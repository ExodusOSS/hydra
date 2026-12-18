import { createInMemoryAtom } from '@exodus/atoms'
import { pick } from '@exodus/basic-utils'
import { SafeError } from '@exodus/errors'
import KeyIdentifier from '@exodus/key-identifier'
import { Address, WalletAccount } from '@exodus/models'
import { when } from 'jest-when'

import assets from '../../__tests__/module/seed/_assets.js'
import { setup } from '../../__tests__/module/utils.js'
import addressProviderDefinition from '../../module/index.js'
import addressProviderReportDefinition from '../index.js'

const { factory: createAddressProvider } = addressProviderDefinition

describe('addressProviderReport', () => {
  let assetsAtom
  let enabledWalletAccountsAtom
  let accountStatesAtom
  let availableAssetNamesByWalletAccountAtom
  let addressProvider

  const walletAccounts = {
    exodus_0: new WalletAccount({
      color: '#ff3974',
      enabled: true,
      icon: 'exodus',
      index: 0,
      label: 'Exodus',
      source: 'exodus',
    }),
    exodus_1: new WalletAccount({
      color: '#30d968',
      enabled: true,
      icon: 'trezor',
      index: 1,
      label: 'asdf',
      source: 'exodus',
    }),
    ftx_0_123: new WalletAccount({
      color: '#30d968',
      enabled: true,
      icon: 'ftx',
      index: 0,
      id: 123,
      label: 'asdf',
      source: 'ftx',
    }),
    trezor_0_123: new WalletAccount({
      color: '#30d968',
      enabled: true,
      icon: 'trezor',
      index: 0,
      id: 123,
      label: 'asdf',
      source: 'trezor',
      model: 'T',
    }),
  }

  const addresses = {
    exodus_0: {
      solana: { bip44: { address: 'sol0', chain: [0, 0] } },
      ethereum: { bip44: { address: 'eth0', chain: [0, 0] } },
      bitcoin: { bip44: { address: 'btc0', chain: [0, 1] } },
      hedera: { bip44: { address: '0.0.1', encodedPublicKey: 'Hsomething1', chain: [0, 0] } },
    },
    exodus_1: {
      solana: { bip44: { address: 'sol1', chain: [0, 0] } },
      ethereum: { bip44: { address: 'eth1', chain: [0, 0] } },
      bitcoin: { bip44: { address: 'btc1', chain: [1, 0] } },
      hedera: { bip44: { address: '0.0.2', encodedPublicKey: 'Hsomething2', chain: [0, 0] } },
    },
    trezor_0_123: {
      ethereum: { bip44: { address: 'eth2', chain: [0, 0] } },
      bitcoin: { bip44: { address: 'btc2', chain: [0, 1] } },
      // solana is not supported
    },
  }

  const getEncodedPublicKey = async ({
    assetName,
    walletAccount,
    purpose,
    chainIndex,
    addressIndex,
  }) => {
    return addresses[walletAccount][assetName][`bip${purpose}`].encodedPublicKey
  }

  const getAddress = async ({ assetName, walletAccount, purpose }) => {
    const {
      accountName,
      address,
      chain = [0, 0],
    } = addresses[walletAccount][assetName][`bip${purpose}`]

    const dummyKeyIdentifier = new KeyIdentifier({
      derivationPath: "m/44'",
      derivationAlgorithm: 'BIP32',
      keyType: assetName === 'solana' ? 'nacl' : 'secp256k1',
    })

    return Address.fromJSON({
      address: accountName || address,
      meta: {
        keyIdentifier: dummyKeyIdentifier,
        path: `m/${chain.join('/')}`,
      },
    })
  }

  beforeEach(() => {
    assetsAtom = createInMemoryAtom({ defaultValue: { value: assets } })

    enabledWalletAccountsAtom = createInMemoryAtom({ defaultValue: walletAccounts })
    accountStatesAtom = createInMemoryAtom({
      defaultValue: {
        exodus_0: {},
        exodus_1: {},
      },
    })

    availableAssetNamesByWalletAccountAtom = createInMemoryAtom({
      defaultValue: {
        exodus_0: ['solana', 'ethereum', 'bitcoin', 'hedera', 'lightningnetwork'],
        exodus_1: ['solana', 'ethereum', 'bitcoin', 'hedera', 'lightningnetwork'],
        ftx_0_123: ['solana', 'ethereum', 'bitcoin'],
        trezor_0_123: ['ethereum', 'bitcoin'],
      },
    })

    addressProvider = {
      getReceiveAddress: jest.fn().mockImplementation(getAddress),
      getEncodedPublicKey: jest.fn().mockImplementation(getEncodedPublicKey),
      getSupportedPurposes: jest.fn().mockImplementation(async () => [44]),
    }
  })

  it('should provide the correct namespace', async () => {
    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })

    expect(report.namespace).toEqual('addressProvider')
  })

  it('should gracefully handle when a wallet does not exist or locked', async () => {
    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })

    expect(report.getSchema().parse(await report.export({ walletExists: false }))).toEqual(null)

    expect(
      report.getSchema().parse(await report.export({ walletExists: true, isLocked: true }))
    ).toEqual(null)
  })

  it('should include VALID_SOURCES in the schema', async () => {
    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })

    const schema = report.getSchema()
    expect(schema._def.innerType._def.keyType._def.checks[0].regex.toString()).toEqual(
      `/^(${WalletAccount.VALID_SOURCES.join('|')})/u`
    )
  })

  it('should report addresses for each enabled wallet account and asset', async () => {
    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })
    const result = report.getSchema().parse(await report.export({ walletExists: true }))

    expect(result).toEqual(addresses)
  })

  it('should sort assets and purposes alphabetically', async () => {
    // Make sure assets are not sorted alphabetically
    const assetNames = ['ethereum', 'solana', 'bitcoin']
    assetsAtom = createInMemoryAtom({ defaultValue: { value: pick(assets, assetNames) } })
    when(addressProvider.getSupportedPurposes)
      .calledWith(expect.objectContaining({ assetName: 'bitcoin' }))
      .mockResolvedValue([84, 44, 86])

    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })
    const result = report.getSchema().parse(await report.export({ walletExists: true }))

    expect(Object.keys(result.exodus_0)).toEqual(['bitcoin', 'ethereum', 'solana'])
    expect(Object.keys(result.exodus_0.bitcoin)).toEqual(['bip44', 'bip84', 'bip86'])
  })

  it('should throw if enabled wallet accounts could not be retrieved', async () => {
    const error = new Error('Could not load enabled accounts')
    jest.spyOn(enabledWalletAccountsAtom, 'get').mockRejectedValue(error)

    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })

    await expect(report.export({ walletExists: true })).rejects.toEqual(error)
  })

  it('should expose error for an asset when supported purposes cannot be determined', async () => {
    const error = new Error('Could not get supported purposes')
    when(addressProvider.getSupportedPurposes)
      .calledWith(expect.objectContaining({ assetName: 'solana' }))
      .mockRejectedValue(error)

    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })
    const result = report.getSchema().parse(await report.export({ walletExists: true }))

    expect(result).toEqual({
      exodus_0: {
        ...addresses.exodus_0,
        solana: { error: expect.any(SafeError) },
      },
      exodus_1: {
        ...addresses.exodus_1,
        solana: { error: expect.any(SafeError) },
      },
      trezor_0_123: addresses.trezor_0_123,
    })
  })

  it('should omit assets without supported purposes, e.g. unsynced hardware wallet assets', async () => {
    when(addressProvider.getSupportedPurposes)
      .calledWith(
        expect.objectContaining({
          assetName: 'ethereum',
          walletAccount: walletAccounts.trezor_0_123,
        })
      )
      .mockResolvedValue([])

    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })
    const result = report.getSchema().parse(await report.export({ walletExists: true }))

    expect(result).toEqual({
      exodus_0: addresses.exodus_0,
      exodus_1: addresses.exodus_1,
      trezor_0_123: pick(addresses.trezor_0_123, ['bitcoin']),
    })
  })

  it('should expose error for an address', async () => {
    const error = new Error('Could not get address')
    when(addressProvider.getReceiveAddress)
      .calledWith(expect.objectContaining({ assetName: 'solana' }))
      .mockRejectedValue(error)

    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom,
      addressProvider,
    })
    const result = report.getSchema().parse(await report.export({ walletExists: true }))

    expect(result).toEqual({
      exodus_0: {
        ...addresses.exodus_0,
        solana: { bip44: { error: expect.any(SafeError) } },
      },
      exodus_1: {
        ...addresses.exodus_1,
        solana: { bip44: { error: expect.any(SafeError) } },
      },
      trezor_0_123: addresses.trezor_0_123,
    })
  })

  it('should skip external wallet accounts', async () => {
    const polymarketAccount = new WalletAccount({ source: WalletAccount.POLYMARKET_SRC, index: 0 })
    const walletAccountName = polymarketAccount.toString()
    const proxyAddress = '0x1234567890abcdef1234567890abcdef12345678'

    const {
      assetsAtom,
      accountStatesAtom,
      walletAccountsAtom,
      addressProvider,
      publicKeyProvider,
    } = await setup({
      walletAccounts: { [walletAccountName]: polymarketAccount },
      externalWalletAddressesAtom: createInMemoryAtom({
        defaultValue: { [walletAccountName]: { matic: proxyAddress } },
      }),
    })

    const report = addressProviderReportDefinition.factory({
      assetsAtom,
      enabledWalletAccountsAtom: walletAccountsAtom,
      accountStatesAtom,
      availableAssetNamesByWalletAccountAtom: createInMemoryAtom({
        defaultValue: { [walletAccountName]: ['matic'] },
      }),
      addressProvider,
      publicKeyProvider,
    })

    const result = report.getSchema().parse(await report.export({ walletExists: true }))

    expect(result).toEqual({})
  })

  describe('extended keys', () => {
    let addressProvider
    let report

    beforeEach(async () => {
      const {
        assetsAtom,
        accountStatesAtom,
        walletAccountsAtom,
        assetSources,
        publicKeyProvider,
        knownAddresses,
        addressCache,
      } = await setup()

      addressProvider = createAddressProvider({
        assetsAtom,
        addressCache,
        accountStatesAtom,
        publicKeyProvider,
        knownAddresses,
        walletAccountsAtom,
        assetSources,
      })

      const enabledWalletAccountsAtom = createInMemoryAtom({
        defaultValue: { exodus_0: walletAccounts.exodus_0 },
      })
      const availableAssetNamesByWalletAccountAtom = createInMemoryAtom({
        defaultValue: {
          exodus_0: ['solana', 'ethereum', 'bitcoin', 'lightningnetwork'],
        },
      })

      report = addressProviderReportDefinition.factory({
        assetsAtom,
        enabledWalletAccountsAtom,
        accountStatesAtom,
        availableAssetNamesByWalletAccountAtom,
        addressProvider,
        publicKeyProvider,
      })
    })

    test('exports extended keys where possible', async () => {
      const result = report.getSchema().parse(await report.export({ walletExists: true }))

      expect(result).toEqual({
        exodus_0: {
          bitcoin: {
            bip44: {
              address: '12sLcvm1KXK5zBmXsAcYrUsqrRcrsuvaUT',
              xpub: 'xpub6Cs97hSdwZAriqnrRxJA8kz7LSYWvxCttTLGBPHNvC6swZCN5D2bkt3SZc7arwtywB4SzD76vBW9YNRPad8qwa5Vxh7s6U99sjiEax3Nz75',
              chain: [0, 0],
            },
            bip84: {
              address: 'bc1qcgclnu4m5lv5k8eg2hytysvnlkjlhmyuyhtrna',
              xpub: 'xpub6D38wHpjsyV5UNaKPe2oXaios5ThiexMA4DQCRQBiiraVAUXCen9LvpY8JjEr54G9WZE467WjuRytH2JrD5CSUdQRD3qyZbzaGf15LLCyDK',
              zpub: 'zpub6rhfYdAaBLa3AxxZ4Mc3wkupD1kbbtwLzHFqmDBxUjcLbN6yhy7Gb48pAieQqtN6xnnqZ3JdfE95erFSHbuE2wzc9tSh9PEy7inHrUGMKdG',
              chain: [0, 0],
            },
            bip86: {
              address: 'bc1puqwugvnl8rkv7hggvtnl5dzahs3ckuwx2aucmadqes2l2trgam6s7r0ncn',
              xpub: 'xpub6DW2vbkDbdmwHeaAfaChFwoRWbW7t7LnSFUeW4rNcswxqdrmuqcefCAh3C4n2BqNbcjx4f7FUhC5VnSpCU8AsaqMmgw966EMLRwcFtdoruN',
              zpub: 'zpub6sAZXw63tzrtzExQLHmwg7zRrXo1mMKnGUX64re9NthiwqVER9wmuKUy5byx219DQtyZZcJNQ1uBGMfwdrxCU4CZWNKzFusKst4u35EeJbk',
              chain: [0, 0],
            },
          },
          ethereum: {
            bip44: {
              address: '0x8DC3a13761B0c72cD309FCBB89560f58926ABc99',
              xpub: 'xpub6C1DE2ZznuwibN77nN9qS6J5tsJ6rwbf5zqW4MonpBN9VDSuoT6ywgd9hUJeshXMjUt15Yt5GWFKa5w3ameJntk4ZsemYBj2B5XR4Kj4tuR',
              chain: [0, 0],
            },
          },
          solana: {
            bip44: {
              address: 'EuNMWG8CzKHBWDGJhiJYZGqPKtC71CZHRpA46e3GLGq2',
              // xpub: solana does not have xpub (ed25519)
              chain: [0, 0],
            },
          },
        },
      })
    }, 20_000)
  }, 20_000)
})
