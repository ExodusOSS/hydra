import createSimpleObserver from '../simple-observer.js'
import { createObservable, freezeValue } from '../enforce-rules.js'
import type { Atom, ResettableListener } from '../utils/types.js'
import type { Storage } from '@exodus/storage-interface'

type Params<D> = {
  key: string
  defaultValue?: D
  isSoleWriter?: boolean
}

function createStorageAtomFactory<T>(params: {
  storage: Storage<T>
}): ReturnType<typeof _createStorageAtomFactory<T>>
function createStorageAtomFactory<T = unknown>(params: {
  storage: Storage
}): ReturnType<typeof _createStorageAtomFactory<T>>
function createStorageAtomFactory<T = unknown>({
  storage,
}: {
  storage: Storage
}): ReturnType<typeof _createStorageAtomFactory<T>> {
  return _createStorageAtomFactory<T>({ storage })
}

const _createStorageAtomFactory = <T = unknown>({ storage }: { storage: Storage }) => {
  function createStorageAtom(opts: Omit<Params<unknown>, 'defaultValue'>): Atom<T | undefined>
  function createStorageAtom<D extends T>(opts: Params<D>): Atom<T | D>
  function createStorageAtom<D extends T>({ key, defaultValue }: Params<D>): Atom<T | D> {
    let version = 0
    const { notify, observe, listeners } = createSimpleObserver<T | undefined>({ enable: true })

    let canUseCached = false
    let snapshot: T | undefined
    let pendingWrite: Promise<void> | undefined

    // enforce-rules make it non concurrent
    const set = async (value: T | undefined) => {
      version++
      snapshot = undefined
      canUseCached = false
      try {
        pendingWrite = value === undefined ? storage.delete(key) : storage.set(key, value)
        await pendingWrite
      } finally {
        pendingWrite = undefined
      }

      snapshot = freezeValue(value === undefined ? defaultValue : value)
      canUseCached = value !== undefined
      await notify(snapshot)

      if (!canUseCached && listeners.length > 0) {
        listeners.forEach((listener) => (listener as ResettableListener<T>).resetCallState())
      }
    }

    const get = async () => {
      if (pendingWrite) {
        await pendingWrite
      }

      if (canUseCached) {
        return snapshot
      }

      const currentVersion = version
      const value = (await storage.get(key)) as T | undefined

      if (currentVersion !== version) {
        return get()
      }

      if (value === undefined) {
        // After reset, the default has already been delivered to observers.
        snapshot ??= freezeValue(defaultValue)
      } else {
        snapshot = freezeValue(value)
      }

      canUseCached = true
      return snapshot
    }

    return createObservable({ get, set, observe, makeGetNonConcurrent: true }) as Atom<T | D>
  }

  return createStorageAtom
}

export default createStorageAtomFactory
