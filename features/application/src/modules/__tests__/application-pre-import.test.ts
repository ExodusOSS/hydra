import type { Atom } from '@exodus/atoms'
import { createInMemoryAtom } from '@exodus/atoms'
import type { Storage } from '@exodus/storage-interface'

import { LifecycleHook } from '../../constants/index.js'
import type { EventLog, Wallet } from '../../utils/types.js'
import { Application } from '../application.js'

const createMemoryStorage = (): Storage => {
  const store = new Map<string, unknown>()
  const make = (prefix: string): Storage =>
    ({
      get: async (key: string) => store.get(`${prefix}${key}`),
      batchGet: async (keys: string[]) => keys.map((key) => store.get(`${prefix}${key}`)),
      set: async (key: string, value: unknown) => {
        store.set(`${prefix}${key}`, value)
      },
      batchSet: async (entries: Record<string, unknown>) => {
        for (const [key, value] of Object.entries(entries)) store.set(`${prefix}${key}`, value)
      },
      delete: async (key: string) => {
        store.delete(`${prefix}${key}`)
      },
      batchDelete: async (keys: string[]) => {
        for (const key of keys) store.delete(`${prefix}${key}`)
      },
      clear: async () => {
        for (const key of store.keys()) {
          if (key.startsWith(prefix)) store.delete(key)
        }
      },
      namespace: (sub: string) => make(`${prefix}${sub}!`),
    }) as unknown as Storage

  return make('')
}

const noopLogger = {
  log: () => {},
  debug: () => {},
  info: () => {},
  warn: () => {},
  error: () => {},
} as any

const noopEventLog: EventLog = {
  record: async () => {},
  remove: async () => {},
  exportFormatted: async () => [],
  clear: async () => {},
  getVersionHistory: async () => [],
  isEmpty: async () => true,
}

const noopErrorTracking = { track: async () => {} }

type TestWallet = Wallet & { imported: boolean }

const createWallet = (): TestWallet => {
  const wallet: TestWallet = {
    imported: false,
    create: async () => ({}),
    import: async () => {
      wallet.imported = true
      return {}
    },
    getMnemonic: async () => '',
    lock: async () => {},
    unlock: async () => {},
    isLocked: async () => true,
    hasPassphraseSet: async () => true,
    clear: async () => {},
    exists: async () => true,
    changePassphrase: async () => {},
  }

  return wallet
}

const buildApplication = async () => {
  const wallet = createWallet()
  const lockedAtom: Atom<boolean> = createInMemoryAtom({ defaultValue: true })
  const backedUpAtom: Atom<boolean> = createInMemoryAtom({ defaultValue: true })

  const application = new Application({
    wallet,
    unsafeStorage: createMemoryStorage() as any,
    lockedAtom,
    backedUpAtom,
    logger: noopLogger,
    eventLog: noopEventLog,
    errorTracking: noopErrorTracking as any,
  } as any)

  await application.start()
  return { application, wallet }
}

describe('Application — pre-import hooks', () => {
  it('rejects import and leaves no restore pending when a pre-import hook rejects', async () => {
    const { application, wallet } = await buildApplication()
    application.hook(LifecycleHook.PreImport, async () => {
      throw new Error('backup failed')
    })

    await expect(application.import({ mnemonic: 'a b c' })).rejects.toThrow('backup failed')

    expect(wallet.imported).toBe(false)
    expect(await application.isRestoring()).toBe(false)
  })

  it('marks a restore pending once the pre-import hooks succeed', async () => {
    const { application, wallet } = await buildApplication()
    application.hook(LifecycleHook.PreImport, async () => {})

    await application.import({ mnemonic: 'a b c' })

    expect(wallet.imported).toBe(true)
    expect(await application.isRestoring()).toBe(true)
  })
})
