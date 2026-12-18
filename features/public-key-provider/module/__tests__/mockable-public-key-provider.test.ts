import { createInMemoryAtom } from '@exodus/atoms'
import KeyIdentifier from '@exodus/key-identifier'
import { WalletAccount } from '@exodus/models'

import type { MockablePublicKeyProviderDependencies } from '../mockable-public-key-provider.js'
import { MockablePublicKeyProvider } from '../mockable-public-key-provider.js'
import type { Asset } from '../utils/types.js'

const xpubs = {
  exodus_0: {
    bitcoin: {
      44: 'xpub01',
      84: 'xpub02',
    },
    litecoin: {
      49: 'xpub03',
    },
  },
  exodus_1: {
    bitcoin: {
      44: 'xpub04',
    },
  },
}

const getKeyIdentifierFactory =
  (assetName: string, coinType: number) =>
  ({ purpose, accountIndex }: any) => {
    const derivationPath = `m/${purpose}'/${coinType}'/${accountIndex}'`

    return new KeyIdentifier({
      derivationAlgorithm: 'BIP32',
      keyType: 'secp256k1',
      assetName,
      derivationPath,
    })
  }

const assets = {
  bitcoin: {
    baseAsset: {
      api: {
        getKeyIdentifier: getKeyIdentifierFactory('bitcoin', 0),
      },
    },
  },
  litecoin: {
    baseAsset: {
      api: {
        getKeyIdentifier: getKeyIdentifierFactory('litecoin', 2),
      },
    },
  },
}

const assetsAtom = createInMemoryAtom({ defaultValue: { value: assets } })

const publicKeyStore = {
  add: jest.fn().mockImplementation(async () => {}),
  addMany: jest.fn().mockImplementation(async () => {}),
  delete: jest.fn().mockImplementation(async () => {}),
  clearSoftwareWalletAccountKeys: jest.fn().mockImplementation(async () => {}),
}

const logger = {
  warn: jest.fn(),
  debug: jest.fn(),
}

const walletAccountsAtom = {
  get: jest.fn().mockResolvedValue({
    exodus_0: {
      index: 0,
      isSoftware: true,
      toString: jest.fn().mockReturnValue('exodus_0'),
    },
    exodus_1: {
      index: 1,
      isSoftware: true,
      toString: jest.fn().mockReturnValue('exodus_1'),
    },
  }),
}

const deps = {
  assetsAtom,
  publicKeyStore,
  logger,
  walletAccountsAtom,
  config: { debug: true },
} as unknown as MockablePublicKeyProviderDependencies

describe('MockablePublicKeyProvider', () => {
  let instance: MockablePublicKeyProvider

  beforeEach(() => {
    jest.clearAllMocks()
    instance = new MockablePublicKeyProvider(deps)
  })

  describe('mocking through IoC container', () => {
    it('ingests all provided mocks', async () => {
      instance = new MockablePublicKeyProvider({ ...deps, config: { xpubs } })
      await instance.onReady

      expect(publicKeyStore.addMany).toHaveBeenCalledTimes(3)
      expect(publicKeyStore.addMany).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({
          keys: [
            {
              xpub: 'xpub01',
              keyIdentifier: new KeyIdentifier({
                assetName: 'bitcoin',
                keyType: 'secp256k1',
                derivationAlgorithm: 'BIP32',
                derivationPath: "m/44'/0'/0'",
              }),
            },
            {
              xpub: 'xpub02',
              keyIdentifier: new KeyIdentifier({
                assetName: 'bitcoin',
                keyType: 'secp256k1',
                derivationAlgorithm: 'BIP32',
                derivationPath: "m/84'/0'/0'",
              }),
            },
          ],
        })
      )

      expect(publicKeyStore.addMany).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({
          keys: [
            {
              xpub: 'xpub03',
              keyIdentifier: new KeyIdentifier({
                assetName: 'litecoin',
                keyType: 'secp256k1',
                derivationAlgorithm: 'BIP32',
                derivationPath: "m/49'/2'/0'",
              }),
            },
          ],
        })
      )

      expect(publicKeyStore.addMany).toHaveBeenNthCalledWith(
        3,
        expect.objectContaining({
          keys: [
            {
              xpub: 'xpub04',
              keyIdentifier: new KeyIdentifier({
                assetName: 'bitcoin',
                keyType: 'secp256k1',
                derivationAlgorithm: 'BIP32',
                derivationPath: "m/44'/0'/1'",
              }),
            },
          ],
        })
      )
    })

    it('throws when mocking xpubs for non-software wallets', async () => {
      walletAccountsAtom.get.mockResolvedValueOnce({
        exodus_0: {
          index: 0,
          isSoftware: false,
          toString: jest.fn().mockReturnValue('exodus_0'),
        },
      })

      await expect(async () => {
        instance = new MockablePublicKeyProvider({ ...deps, config: { xpubs } })
        await instance.onReady
      }).rejects.toThrow('mocking xpubs is currently only supported for software walletAccounts')
    })

    it('skips entries when asset has no baseAsset.api', async () => {
      // Regression: previously we passed `{ keyIdentifier: undefined }` to addMany
      // for assets where baseAsset.api was missing, which would crash inside the
      // store. flatMap should drop those entries entirely.
      const assetsAtomWithoutApi = createInMemoryAtom({
        defaultValue: {
          value: {
            bitcoin: {
              baseAsset: {
                /* api intentionally missing */
              } as Asset,
            } as Asset,
          },
        },
      })

      instance = new MockablePublicKeyProvider({
        ...deps,
        assetsAtom: assetsAtomWithoutApi,
        config: { xpubs: { exodus_0: { bitcoin: { 44: 'xpub01' } } } },
      })
      await instance.onReady

      expect(publicKeyStore.addMany).toHaveBeenCalledWith(expect.objectContaining({ keys: [] }))
    })
  })

  describe('.mockXPub()', () => {
    const walletAccount = new WalletAccount({ ...WalletAccount.DEFAULT })
    const payload = {
      walletAccount,
      xpub: 'xpub05',
      keyIdentifier: new KeyIdentifier({
        assetName: 'bitcoin',
        keyType: 'secp256k1',
        derivationAlgorithm: 'BIP32',
        derivationPath: "m/44'/0'/0'",
      }),
    }

    it('mocks a single xpub', async () => {
      await instance.mockXPub(payload)
      expect(publicKeyStore.add).toHaveBeenCalledTimes(1)
      expect(publicKeyStore.add).toHaveBeenCalledWith(payload)
    })

    it('throws for non-software accounts', async () => {
      await expect(async () => {
        await instance.mockXPub({
          ...payload,
          walletAccount: new WalletAccount({
            ...walletAccount,
            source: WalletAccount.TREZOR_SRC,
            id: 'trezor',
          }),
        })
      }).rejects.toThrow('mocking xpubs is currently only supported for software walletAccounts')
    })
  })

  describe('unmockXPub', () => {
    const payload = {
      walletAccountName: 'exodus_0',
      keyIdentifier: new KeyIdentifier({
        assetName: 'bitcoin',
        keyType: 'secp256k1',
        derivationAlgorithm: 'BIP32',
        derivationPath: "m/44'/0'/0'",
      }),
    }

    it('clears a single xpub mock', async () => {
      await instance.unmockXPub(payload)
      expect(publicKeyStore.delete).toHaveBeenCalledTimes(1)
      expect(publicKeyStore.delete).toHaveBeenCalledWith(payload)
    })
  })

  describe('reading mocked xpubs', () => {
    const keyIdentifier = new KeyIdentifier({
      assetName: 'bitcoin',
      keyType: 'secp256k1',
      derivationAlgorithm: 'BIP32',
      derivationPath: "m/44'/0'/0'",
    })

    it.each([
      { useMockedXpubs: undefined, dev: true, expected: 'xpub-mocked' },
      { useMockedXpubs: undefined, dev: false, expected: 'xpub-derived' },
      { useMockedXpubs: true, dev: false, expected: 'xpub-mocked' },
      { useMockedXpubs: false, dev: true, expected: 'xpub-derived' },
    ])(
      'returns $expected when useMockedXpubs is $useMockedXpubs and dev is $dev',
      async ({ useMockedXpubs, dev, expected }) => {
        const keychain = {
          exportKey: jest.fn().mockResolvedValue({ xpub: 'xpub-derived', publicKey: undefined }),
        }
        instance = new MockablePublicKeyProvider({
          ...deps,
          keychain,
          config: { useMockedXpubs },
          getBuildMetadata: async () => ({ dev }),
          publicKeyStore: {
            ...publicKeyStore,
            get: jest.fn().mockResolvedValue({ xpub: 'xpub-mocked', publicKey: undefined }),
          },
        } as unknown as MockablePublicKeyProviderDependencies)

        await expect(
          instance.getExtendedPublicKey({ walletAccount: 'exodus_0', keyIdentifier })
        ).resolves.toBe(expected)
      }
    )
  })

  describe('clearAllMocks', () => {
    it('clears all mocks at once', async () => {
      jest.clearAllMocks()
      await instance.clearAllMocks()
      expect(publicKeyStore.clearSoftwareWalletAccountKeys).toHaveBeenCalledTimes(1)
    })
  })
})
