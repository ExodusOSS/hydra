import assert from 'minimalistic-assert'

import enforceObservableRules from '../enforce-rules.js'
import createSimpleObserver from '../simple-observer.js'
import type { Keystore, KeystoreValue } from '../utils/types.js'

const getRange = (offset: number, length: number) => Array.from({ length }, (_, i) => i + offset)

const BATCH_SIZE = 5
// Recovery Mode in the mobile app reads backup slots 0 to 5, so a scan always covers that range
const MIN_SCANNED_SLOTS = 10

const stableStringify = (value: unknown): string =>
  JSON.stringify(value, (_key, item: unknown) =>
    item && typeof item === 'object' && !Array.isArray(item)
      ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
      : item
  )

type Params = {
  keystore: Keystore
  config: {
    key: string
    getOpts?: object
    setOpts?: object
    deleteOpts?: object
    separator?: string
    isSoleWriter?: boolean
    defaultValue?: KeystoreValue[]
    isUnreadableEntryError?: (error: unknown) => boolean
  }
}

type ReadableSlot = { index: number; key: string; value: KeystoreValue; unreadable?: false }
type UnreadableSlot = { index: number; key: string; unreadable: true }
type Slot = ReadableSlot | UnreadableSlot

const isReadable = (slot: Slot): slot is ReadableSlot => !slot.unreadable

const createSequencedKeystoreAtom = ({
  keystore,
  config: {
    //
    key,
    separator = '.',
    defaultValue = [],
    isSoleWriter,
    getOpts,
    setOpts,
    deleteOpts,
    isUnreadableEntryError = () => false,
  },
}: Params) => {
  assert(key, 'sequence keystore atom: key missing')

  assert(typeof key === 'string', 'sequence keystore atom: key must be a string')

  assert(Array.isArray(defaultValue), 'sequence keystore atom: default value must be an array')

  const { notify, observe } = createSimpleObserver<KeystoreValue[] | undefined>({
    enable: isSoleWriter,
  })

  let cache: KeystoreValue[] | undefined
  let isCachePopulated = false
  // Indexes that ever failed to read in this session; set() never overwrites or deletes them
  const protectedIndexes = new Set<number>()

  const getKey = (index: number) =>
    key.endsWith(separator) ? `${key}${index}` : `${key}${separator}${index}`

  const getByIndex = async (index: number): Promise<Slot | undefined> => {
    const key = getKey(index)
    try {
      const value = await keystore.getSecret(key, getOpts)
      if (value) return { index, key, value }
    } catch (error) {
      if (!isUnreadableEntryError(error)) throw error
      protectedIndexes.add(index)
      return { index, key, unreadable: true }
    }
  }

  const list = async () => {
    let result: Slot[] = []
    let batch: (Slot | undefined)[] = []
    let offset = 0

    // paginate until we're out of items
    do {
      const range = getRange(offset, BATCH_SIZE)
      batch = await Promise.all(range.map(getByIndex))
      batch = batch.filter(Boolean)
      result = [...result, ...batch] as Slot[]
      offset += BATCH_SIZE
    } while (offset < MIN_SCANNED_SLOTS || batch.length > 0)

    return result
  }

  const deleteKeys = async (keys: string[]) => {
    await Promise.all(keys.map((key) => keystore.deleteSecret(key, deleteOpts)))
  }

  const write = async (slots: Slot[], values: KeystoreValue[], untouchable: Set<number>) => {
    const targets: number[] = []
    for (let index = 0; targets.length < values.length; index++) {
      if (!untouchable.has(index)) targets.push(index)
    }

    const occupants = new Map(
      slots
        .filter(isReadable)
        .map((slot) => [slot.index, { serialized: stableStringify(slot.value), value: slot.value }])
    )
    const serialized = values.map(stableStringify)
    const wanted = new Set(serialized)
    const persisted = new Set<string>()
    const scratch = new Set<number>()
    let pending: number[] = []
    serialized.forEach((item, position) => {
      if (occupants.get(targets[position]!)?.serialized === item) persisted.add(item)
      else pending.push(position)
    })

    const store = async (index: number, value: KeystoreValue, item: string) => {
      await keystore.setSecret(getKey(index), value, setOpts)
      occupants.set(index, { serialized: item, value })
      persisted.add(item)
    }

    let parked = false
    while (pending.length > 0) {
      const remaining: number[] = []
      for (const position of pending) {
        const target = targets[position]!
        const occupant = occupants.get(target)
        const isFree =
          occupant === undefined ||
          !wanted.has(occupant.serialized) ||
          persisted.has(occupant.serialized)
        if (!isFree) {
          remaining.push(position)
          continue
        }

        await store(target, values[position]!, serialized[position]!)
      }

      if (remaining.length === pending.length) {
        assert(!parked, 'sequence keystore atom: cannot order writes')
        const blocked = occupants.get(targets[remaining[0]!]!)!
        let index = 0
        while (targets.includes(index) || untouchable.has(index) || occupants.has(index)) index++
        scratch.add(index)
        await store(index, blocked.value, blocked.serialized)
        parked = true
      } else {
        parked = false
      }

      pending = remaining
    }

    return { targets, scratch }
  }

  const set = async (value?: KeystoreValue[]) => {
    const slots = await list()

    if (value === undefined) {
      await deleteKeys(slots.map((slot) => slot.key))
      protectedIndexes.clear()
    } else {
      assert(Array.isArray(value), 'sequence keystore atom: set value must be an array')

      const { targets, scratch } = await write(slots, value, protectedIndexes)
      const stale = slots.filter(
        (slot) =>
          isReadable(slot) && !targets.includes(slot.index) && !protectedIndexes.has(slot.index)
      )
      await deleteKeys([...stale.map((slot) => slot.key), ...[...scratch].map(getKey)])
    }

    if (isSoleWriter) {
      cache = value
      isCachePopulated = true
      await notify(value)
    }
  }

  const get = async () => {
    if (isCachePopulated) return cache

    const slots = await list()
    const items = slots.filter(isReadable)
    const value = items.length === 0 ? undefined : items.map((item) => item.value)

    if (isSoleWriter) {
      cache = value
      isCachePopulated = true
    }

    return value
  }

  return enforceObservableRules({
    get,
    set,
    observe,
    defaultValue,
  })
}

export default createSequencedKeystoreAtom
