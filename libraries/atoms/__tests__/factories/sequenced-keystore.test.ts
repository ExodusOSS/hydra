import createInMemoryStorage from '@exodus/storage-memory'

import createSequencedKeystoreAtom from '../../src/factories/sequenced-keystore.js'
import type { Keystore, KeystoreValue } from '../../src/utils/types.js'

describe('sequenced-keystore atom', () => {
  type Params = {
    initialValue?: (string | number)[]
    key?: string
    defaultValue?: (string | number)[]
    storage?: ReturnType<typeof createInMemoryStorage>
    unreadable?: Set<string>
    isUnreadableEntryError?: (error: unknown) => boolean
  }

  const unreadableError = () => Object.assign(new Error('cannot decrypt'), { code: 'UNREADABLE' })

  const factory = async ({
    initialValue,
    key = '',
    defaultValue = [],
    storage = createInMemoryStorage(),
    unreadable = new Set<string>(),
    isUnreadableEntryError,
  }: Params = {}) => {
    if (initialValue !== undefined) {
      await Promise.all(initialValue.map((value, index) => storage.set(`${key}.${index}`, value)))
    }

    const keystore = {
      getSecret: jest.fn(async (key: string) => {
        if (unreadable.has(key)) throw unreadableError()
        return storage.get(key)
      }),
      setSecret: jest.fn(storage.set),
      deleteSecret: jest.fn(storage.delete),
    } as unknown as jest.Mocked<Keystore>

    const atom = createSequencedKeystoreAtom({
      keystore,
      config: {
        key,
        defaultValue,
        isSoleWriter: true,
        isUnreadableEntryError,
      },
    })

    return { atom, storage, keystore, unreadable }
  }

  const readAll = (storage: ReturnType<typeof createInMemoryStorage>, keys: string[]) =>
    Promise.all(keys.map((key) => storage.get(key)))

  test('throw if key missing', async () => {
    await expect(factory()).rejects.toThrow(/key missing/)
  })

  test('throw if non array default value passed', async () => {
    await expect(factory({ key: 'test', defaultValue: {} as never })).rejects.toThrow(
      /must be an array/
    )
  })

  test('supports get()', async () => {
    const { atom } = await factory({ key: 'test' })
    await atom.set(['a'])

    expect(await atom.get()).toEqual(['a'])
  })

  test('supports get() with defaultValue', async () => {
    const { atom } = await factory({ key: 'test', defaultValue: ['a'] })

    expect(await atom.get()).toEqual(['a'])
  })

  test('emits current value to observers', async () => {
    const { atom } = await factory({ key: 'test', initialValue: ['a'] })
    const value = await new Promise(atom.observe)

    expect(value).toEqual(['a'])
  })

  test('emits updates to observers', async () => {
    const { atom } = await factory({ key: 'test' })

    const jestFn = jest.fn()

    atom.observe((result) => jestFn(result))

    await atom.set(['b'])

    expect(jestFn).toHaveBeenCalledTimes(2)
    expect(jestFn).toHaveBeenNthCalledWith(1, [])
    expect(jestFn).toHaveBeenNthCalledWith(2, ['b'])
  })

  test('get() returns the new value after set()', async () => {
    const { atom } = await factory({ key: 'a.b.c' })
    await atom.set([1, 2])
    expect(await atom.get()).toEqual([1, 2])
  })

  test('observe() is not notified after unsubscribe', async () => {
    const { atom } = await factory({ key: 'a.b.c' })
    const jestFn = jest.fn()

    const unsubscribe = atom.observe((result) => jestFn(result))

    await atom.set([2])
    unsubscribe()
    await atom.set([3])

    expect(jestFn).toHaveBeenCalledTimes(2)
    expect(jestFn).toHaveBeenNthCalledWith(1, [])
    expect(jestFn).toHaveBeenNthCalledWith(2, [2])
  })

  test('throws if set() non array value', async () => {
    const { atom } = await factory({ key: 'a.b.c' })

    await expect(atom.set(1 as never)).rejects.toThrow(/must be an array/)
  })

  test('set(undefined) should clear sequence', async () => {
    const { atom, storage } = await factory({ key: 'a.b.c' })

    await atom.set([1, 2, 3])

    expect(await atom.get()).toEqual([1, 2, 3])

    await atom.set(undefined)

    expect(await atom.get()).toEqual([])
    expect(await storage.get('a.b.c.0')).toEqual(undefined)
    expect(await storage.get('a.b.c.1')).toEqual(undefined)
    expect(await storage.get('a.b.c.2')).toEqual(undefined)
  })

  test('get() is idempotent on empty keystore', async () => {
    const { atom } = await factory({ key: 'test', defaultValue: ['default'] })

    const first = await atom.get()
    const second = await atom.get()

    expect(first).toEqual(second)
  })

  test('get() is idempotent after set(undefined)', async () => {
    const { atom } = await factory({ key: 'test' })

    await atom.set([1, 2, 3])
    await atom.set(undefined)

    const first = await atom.get()
    const second = await atom.get()

    expect(first).toEqual(second)
  })

  test('get() is idempotent with data', async () => {
    const { atom } = await factory({ key: 'test' })

    await atom.set([1, 2])

    const first = await atom.get()
    const second = await atom.get()

    expect(first).toEqual([1, 2])
    expect(first).toEqual(second)
  })

  test('set() should write sequentially in storage', async () => {
    const { atom, storage } = await factory({ key: 'a.b.c' })

    await atom.set([1, 2, 3])

    expect(await storage.get('a.b.c.0')).toEqual(1)
    expect(await storage.get('a.b.c.1')).toEqual(2)
    expect(await storage.get('a.b.c.2')).toEqual(3)
    expect(await storage.get('a.b.c.3')).toEqual(undefined)

    await atom.set([4, 5])

    expect(await storage.get('a.b.c.0')).toEqual(4)
    expect(await storage.get('a.b.c.1')).toEqual(5)
    expect(await storage.get('a.b.c.2')).toEqual(undefined)
    expect(await storage.get('a.b.c.3')).toEqual(undefined)
  })

  test('set() leaves storage untouched when a write fails', async () => {
    const { atom, storage, keystore } = await factory({ key: 'k', initialValue: ['A', 'B', 'C'] })
    keystore.setSecret.mockRejectedValueOnce(new Error('write failed'))

    await expect(atom.set(['B', 'C'])).rejects.toThrow('write failed')

    expect(await readAll(storage, ['k.0', 'k.1', 'k.2'])).toEqual(['A', 'B', 'C'])
    expect(keystore.deleteSecret).not.toHaveBeenCalled()
    const { atom: fresh } = await factory({ key: 'k', storage })
    expect(await fresh.get()).toEqual(['A', 'B', 'C'])
  })

  const snapshotWrites = (
    keystore: jest.Mocked<Keystore>,
    storage: ReturnType<typeof createInMemoryStorage>,
    keys: string[]
  ) => {
    const snapshots: unknown[][] = []
    keystore.setSecret.mockImplementation(async (key, value) => {
      await storage.set(key, value)
      snapshots.push(await readAll(storage, keys))
    })
    return snapshots
  }

  test('set() swaps two entries without losing either', async () => {
    const { atom, storage, keystore } = await factory({ key: 'k', initialValue: ['A', 'B'] })
    const keys = ['k.0', 'k.1', 'k.2', 'k.3']
    const snapshots = snapshotWrites(keystore, storage, keys)

    await atom.set(['B', 'A'])

    expect(snapshots.length).toBeGreaterThan(0)
    for (const snapshot of snapshots) {
      expect(snapshot).toEqual(expect.arrayContaining(['A', 'B']))
    }

    expect(await readAll(storage, keys)).toEqual(['B', 'A', undefined, undefined])
    const { atom: fresh } = await factory({ key: 'k', storage })
    expect(await fresh.get()).toEqual(['B', 'A'])
  })

  test('set() rotates three entries without losing any', async () => {
    const { atom, storage, keystore } = await factory({ key: 'k', initialValue: ['A', 'B', 'C'] })
    const keys = ['k.0', 'k.1', 'k.2', 'k.3', 'k.4']
    const snapshots = snapshotWrites(keystore, storage, keys)

    await atom.set(['C', 'A', 'B'])

    expect(snapshots.length).toBeGreaterThan(0)
    for (const snapshot of snapshots) {
      expect(snapshot).toEqual(expect.arrayContaining(['A', 'B', 'C']))
    }

    expect(await readAll(storage, keys)).toEqual(['C', 'A', 'B', undefined, undefined])
    const { atom: fresh } = await factory({ key: 'k', storage })
    expect(await fresh.get()).toEqual(['C', 'A', 'B'])
  })

  test('set() performs two independent swaps without losing any', async () => {
    const { atom, storage, keystore } = await factory({
      key: 'k',
      initialValue: ['A', 'B', 'C', 'D'],
    })
    const keys = ['k.0', 'k.1', 'k.2', 'k.3', 'k.4', 'k.5']
    const snapshots = snapshotWrites(keystore, storage, keys)

    await atom.set(['B', 'A', 'D', 'C'])

    expect(snapshots.length).toBeGreaterThan(0)
    for (const snapshot of snapshots) {
      expect(snapshot).toEqual(expect.arrayContaining(['A', 'B', 'C', 'D']))
    }

    expect(await readAll(storage, keys)).toEqual(['B', 'A', 'D', 'C', undefined, undefined])
    const { atom: fresh } = await factory({ key: 'k', storage })
    expect(await fresh.get()).toEqual(['B', 'A', 'D', 'C'])
  })

  test('set() treats equal objects with different key order as the same entry', async () => {
    const { atom, keystore } = await factory({ key: 'k' })
    await atom.set([{ a: 1, b: 2 }, { c: 3 }] as never)
    keystore.setSecret.mockClear()

    await atom.set([{ b: 2, a: 1 }] as never)

    expect(keystore.setSecret).not.toHaveBeenCalled()
    expect(keystore.deleteSecret.mock.calls.map(([key]) => key)).toEqual(['k.1'])
  })

  describe('unreadable entries', () => {
    const isUnreadableEntryError = (error: unknown) =>
      (error as { code?: string })?.code === 'UNREADABLE'

    test('get() skips an unreadable entry and keeps reading past it', async () => {
      const { atom } = await factory({
        key: 'k',
        initialValue: [1, 2, 3, 4, 5, 6, 7],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })

      expect(await atom.get()).toEqual([1, 3, 4, 5, 6, 7])
    })

    test('get() skips an unreadable entry when every other slot is empty', async () => {
      const { atom } = await factory({
        key: 'k',
        initialValue: [1],
        unreadable: new Set(['k.0']),
        isUnreadableEntryError,
      })

      expect(await atom.get()).toEqual([])
    })

    test('set() writes around an unreadable entry and never touches it', async () => {
      const { atom, storage, keystore } = await factory({
        key: 'k',
        initialValue: [1, 2, 3],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })

      await atom.set([1, 3, 4])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3'])).toEqual([1, 2, 3, 4])
      expect(keystore.setSecret.mock.calls.map(([key]) => key)).not.toContain('k.1')
      expect(keystore.deleteSecret).not.toHaveBeenCalled()
      expect(await atom.get()).toEqual([1, 3, 4])

      await atom.set([3])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3'])).toEqual([
        3,
        2,
        undefined,
        undefined,
      ])
      expect(keystore.deleteSecret.mock.calls.map(([key]) => key)).not.toContain('k.1')
    })

    test('set(undefined) deletes unreadable entries too', async () => {
      const { atom, storage } = await factory({
        key: 'k',
        initialValue: [1, 2],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })

      await atom.set(undefined)

      expect(await readAll(storage, ['k.0', 'k.1'])).toEqual([undefined, undefined])
    })

    test('set() never overwrites an entry that failed to read when the cache was filled', async () => {
      const { atom, storage, unreadable } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C'],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })
      expect(await atom.get()).toEqual(['A', 'C'])
      unreadable.delete('k.1')

      await atom.set(['A', 'C', 'D'])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3'])).toEqual(['A', 'B', 'C', 'D'])
      const { atom: fresh } = await factory({ key: 'k', storage, isUnreadableEntryError })
      expect(await fresh.get()).toEqual(['A', 'B', 'C', 'D'])
    })

    test('set() deletes only the entries the caller removed', async () => {
      const { atom, storage, keystore, unreadable } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C'],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })
      expect(await atom.get()).toEqual(['A', 'C'])
      unreadable.delete('k.1')

      await atom.set(['A'])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2'])).toEqual(['A', 'B', undefined])
      expect(keystore.deleteSecret.mock.calls.map(([key]) => key)).toEqual(['k.2'])
    })

    test('set() keeps protecting an entry that failed to read once across later writes', async () => {
      const { atom, storage, keystore, unreadable } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C'],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })
      expect(await atom.get()).toEqual(['A', 'C'])
      unreadable.delete('k.1')

      await atom.set(['A', 'C', 'D'])
      await atom.set(['A', 'C', 'D', 'E'])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3', 'k.4'])).toEqual([
        'A',
        'B',
        'C',
        'D',
        'E',
      ])
      expect(keystore.deleteSecret).not.toHaveBeenCalled()
      const { atom: fresh } = await factory({ key: 'k', storage, isUnreadableEntryError })
      expect(await fresh.get()).toEqual(['A', 'B', 'C', 'D', 'E'])
    })

    test('set() keeps protecting an entry that failed to read once across a later removal', async () => {
      const { atom, storage, keystore, unreadable } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C'],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError,
      })
      expect(await atom.get()).toEqual(['A', 'C'])
      unreadable.delete('k.1')

      await atom.set(['A', 'C', 'D'])
      await atom.set(['A'])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3'])).toEqual([
        'A',
        'B',
        undefined,
        undefined,
      ])
      expect(keystore.deleteSecret.mock.calls.map(([key]) => key).sort()).toEqual(['k.2', 'k.3'])
    })

    test('set() persists every value when an entry stops reading after the cache was filled', async () => {
      const { atom, storage, keystore, unreadable } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C', 'D'],
        isUnreadableEntryError,
      })
      expect(await atom.get()).toEqual(['A', 'B', 'C', 'D'])
      unreadable.add('k.1')

      await atom.set(['A', 'B', 'C', 'D', 'E'])

      expect(keystore.deleteSecret).not.toHaveBeenCalled()
      expect(await storage.get('k.1')).toEqual('B')
      unreadable.delete('k.1')
      const { atom: fresh } = await factory({ key: 'k', storage, isUnreadableEntryError })
      expect(await fresh.get()).toEqual(expect.arrayContaining(['A', 'B', 'C', 'D', 'E']))
    })

    test('set() moves an entry to its new slot before its old slot is overwritten', async () => {
      const { atom, storage, keystore, unreadable } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C', 'D'],
        isUnreadableEntryError,
      })
      expect(await atom.get()).toEqual(['A', 'B', 'C', 'D'])
      unreadable.add('k.1')

      const writes: [string, unknown][] = []
      const snapshots: unknown[][] = []
      keystore.setSecret.mockImplementation(async (key, value) => {
        await storage.set(key, value)
        writes.push([key, value])
        snapshots.push(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3']))
      })

      await atom.set(['A', 'B', 'C'])

      expect(writes).toEqual([
        ['k.3', 'C'],
        ['k.2', 'B'],
      ])
      for (const snapshot of snapshots) {
        expect(snapshot).toEqual(expect.arrayContaining(['A', 'B', 'C']))
      }

      expect(keystore.deleteSecret).not.toHaveBeenCalled()
    })

    test('get() still rejects on an unrecognised read error', async () => {
      const { atom } = await factory({
        key: 'k',
        initialValue: [1, 2],
        unreadable: new Set(['k.1']),
        isUnreadableEntryError: () => false,
      })

      await expect(atom.get()).rejects.toThrow('cannot decrypt')
    })

    test('get() rejects on a read error when no classifier is configured', async () => {
      const { atom } = await factory({
        key: 'k',
        initialValue: [1, 2],
        unreadable: new Set(['k.1']),
      })

      await expect(atom.get()).rejects.toThrow('cannot decrypt')
    })

    test('set() protects an unreadable entry classified during a read that then rejected', async () => {
      const unreadable = new Set(['k.1'])
      const failing = new Set(['k.2'])
      const { atom, storage, keystore } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C'],
        unreadable,
        isUnreadableEntryError,
      })
      keystore.getSecret.mockImplementation(async (key: string) => {
        if (failing.has(key)) throw new Error('transient')
        if (unreadable.has(key)) throw unreadableError()
        return (await storage.get(key)) as KeystoreValue
      })

      await expect(atom.get()).rejects.toThrow('transient')

      failing.clear()
      unreadable.clear()
      await atom.set(['A', 'C'])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2'])).toEqual(['A', 'B', 'C'])
      expect(keystore.setSecret).not.toHaveBeenCalled()
      expect(keystore.deleteSecret).not.toHaveBeenCalled()
    })

    const clearAroundUnreadableLastSlot = async () => {
      const unreadable = new Set(['k.5'])
      const { atom, storage, keystore } = await factory({
        key: 'k',
        initialValue: ['A', 'B', 'C', 'D', 'E', 'F'],
        unreadable,
        isUnreadableEntryError,
      })

      await atom.set([])

      expect(keystore.deleteSecret.mock.calls.map(([key]) => key).sort()).toEqual([
        'k.0',
        'k.1',
        'k.2',
        'k.3',
        'k.4',
      ])
      expect(await storage.get('k.5')).toEqual('F')

      return { storage, unreadable }
    }

    test('a fresh atom still finds an unreadable entry behind empty slots when clearing', async () => {
      const { storage, unreadable } = await clearAroundUnreadableLastSlot()

      const { atom: fresh } = await factory({
        key: 'k',
        storage,
        unreadable,
        isUnreadableEntryError,
      })
      expect(await fresh.get()).toEqual([])

      await fresh.set(undefined)

      expect(await storage.get('k.5')).toEqual(undefined)
    })

    test('a fresh atom still protects an unreadable entry behind empty slots when writing', async () => {
      const { storage, unreadable } = await clearAroundUnreadableLastSlot()

      const { atom: fresh, keystore } = await factory({
        key: 'k',
        storage,
        unreadable,
        isUnreadableEntryError,
      })
      await fresh.set(['a', 'b', 'c', 'd', 'e', 'f'])

      expect(await readAll(storage, ['k.0', 'k.1', 'k.2', 'k.3', 'k.4', 'k.5', 'k.6'])).toEqual([
        'a',
        'b',
        'c',
        'd',
        'e',
        'F',
        'f',
      ])
      expect(keystore.setSecret.mock.calls.map(([key]) => key)).not.toContain('k.5')
      expect(keystore.deleteSecret).not.toHaveBeenCalled()
    })
  })
})
