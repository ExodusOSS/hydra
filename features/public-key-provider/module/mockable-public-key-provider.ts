import type { PublicKeyProviderDependencies } from './public-key-provider.js'
import { PublicKeyProvider } from './public-key-provider.js'
import type { AddParams, GetParams, IPublicKeyStore } from './store/types.js'
import type { Logger } from '@exodus/logger'
import type { WalletAccount } from '@exodus/models'
import type { Atom } from '@exodus/atoms'
import type { Definition } from '@exodus/dependency-types'
import pDefer from 'p-defer'
import type { Asset } from './utils/types.js'

/** Purpose -> XPub */
type RawXPubMockAsset = Record<number, string>

type RawXPubMockAccount = {
  [assetName: string]: RawXPubMockAsset
}

type RawXPubMock = {
  [walletAccount: string]: RawXPubMockAccount
}

export type MockablePublicKeyProviderDependencies = PublicKeyProviderDependencies & {
  config: {
    xpubs?: RawXPubMock
    /** Read mocked xpubs for software wallet accounts. Defaults to `buildMetadata.dev`. */
    useMockedXpubs?: boolean
  }
  assetsAtom: Atom<{ value: Record<string, Asset> }>
}

type MockedXPub = Pick<AddParams, 'walletAccount' | 'xpub' | 'keyIdentifier'>
type ClearParams = Pick<GetParams, 'walletAccountName' | 'keyIdentifier'>

/**
 * This class provides a dev interface for injecting mocked XPUB keys (Extended Public Keys).
 * @see {@link https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki#user-content-Extended_keys|BIP32 - Extended keys}
 * @remarks
 * It can be either used via its exposed API, or through the IoC container by registering a "xpubs" definition.
 * @example
 * ```
 * container.register({
 *   id: 'xpubs',
 *   factory: () => {
 *     return {
 *       exodus_0: {
 *         bitcoin: {
 *           44: 'xpub6ByVzenfCtnyd48...'
 *         },
 *       },
 *     };
 *   }
 * })
 * ```
 */
export class MockablePublicKeyProvider extends PublicKeyProvider {
  public readonly onReady: Promise<unknown>

  readonly #publicKeyStore: IPublicKeyStore
  readonly #assetsAtom: Atom<{ value: Record<string, Asset> }>
  readonly #logger: Logger
  readonly #useMockedXpubs?: boolean
  readonly #walletAccountsAtom: Atom<{
    [name: string]: WalletAccount
  }>

  constructor({
    config,
    assetsAtom,
    publicKeyStore,
    walletAccountsAtom,
    logger,
    keychain,
    getBuildMetadata,
  }: MockablePublicKeyProviderDependencies) {
    super({ keychain, logger, walletAccountsAtom, publicKeyStore, getBuildMetadata })

    const deferred = pDefer()
    this.onReady = deferred.promise

    this.#assetsAtom = assetsAtom
    this.#publicKeyStore = publicKeyStore
    this.#walletAccountsAtom = walletAccountsAtom
    this.#logger = logger
    this.#useMockedXpubs = config.useMockedXpubs

    this.onReady = this.#ingestMocks(config.xpubs)
  }

  protected override async canUseStoredKeys(walletAccount: WalletAccount): Promise<boolean> {
    if (this.#useMockedXpubs === undefined) return super.canUseStoredKeys(walletAccount)
    return walletAccount.isHardware || this.#useMockedXpubs
  }

  #processAssetSource = async (
    walletAccount: WalletAccount,
    assetName: string,
    details: RawXPubMockAsset
  ) => {
    const walletAccountName = walletAccount.toString()
    const { value: assets } = await this.#assetsAtom.get()
    const asset = assets[assetName]!

    const keys = Object.entries(details).flatMap(([purpose, xpub]) => {
      const keyIdentifier = asset.baseAsset.api?.getKeyIdentifier({
        accountIndex: walletAccount.index!,
        compatibilityMode: walletAccount.compatibilityMode,
        purpose: Number(purpose),
      })

      this.#logger.debug(
        'Mocking',
        assetName,
        'xpub with derivation path',
        keyIdentifier?.derivationPath,
        'for wallet account',
        walletAccountName
      )

      return keyIdentifier ? [{ keyIdentifier, xpub }] : []
    })

    await this.#publicKeyStore.addMany({ walletAccount, keys })
  }

  #validateAccountType = (walletAccount: WalletAccount) => {
    if (!walletAccount.isSoftware) {
      throw new Error('mocking xpubs is currently only supported for software walletAccounts')
    }
  }

  #processAccount = async (walletAccount: WalletAccount, account: RawXPubMockAccount) => {
    this.#validateAccountType(walletAccount)
    for (const [assetName, details] of Object.entries(account)) {
      await this.#processAssetSource(walletAccount, assetName, details)
    }
  }

  #ingestMocks = async (mockXPubs?: RawXPubMock) => {
    await this.#publicKeyStore.clearSoftwareWalletAccountKeys()
    if (!mockXPubs) {
      return
    }

    const walletAccounts = await this.#walletAccountsAtom.get()

    for (const [walletAccountName, account] of Object.entries(mockXPubs)) {
      const walletAccount = walletAccounts[walletAccountName]
      if (!walletAccount) {
        this.#logger.debug('Account not found, cannot mock XPUBs: ', walletAccountName)
        continue
      }

      await this.#processAccount(walletAccount, account)
    }
  }

  mockXPub = async (xpub: MockedXPub) => {
    this.#validateAccountType(xpub.walletAccount)
    await this.#publicKeyStore.add(xpub)
  }

  unmockXPub = async (params: ClearParams) => {
    return this.#publicKeyStore.delete(params)
  }

  clearAllMocks = async () => {
    await this.#publicKeyStore.clearSoftwareWalletAccountKeys()
  }
}

const factory = (dependencies: MockablePublicKeyProviderDependencies) =>
  new MockablePublicKeyProvider(dependencies)

const mockablePublicKeyProviderDefinition = {
  id: 'mockablePublicKeyProvider',
  type: 'module',
  factory,
  dependencies: [
    'publicKeyStore',
    'keychain',
    'walletAccountsAtom',
    'assetsAtom',
    'logger',
    'config',
    'getBuildMetadata',
  ],
  public: true,
} as const satisfies Definition

export default mockablePublicKeyProviderDefinition
