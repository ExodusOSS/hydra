import type { SelectorDefinition } from '@exodus/redux-dependency-injection'
import type NumberUnit from '@exodus/currency'
const resultFunction = (
  walletAccounts: string[],
  getAssetBalances: (account: string) => Record<string, NumberUnit>
) =>
  walletAccounts.reduce<Record<string, NumberUnit>>((all, walletAccount) => {
    for (const [assetName, balance] of Object.entries(getAssetBalances(walletAccount))) {
      if (!all[assetName]) {
        all[assetName] = balance
        continue
      }

      all[assetName] = all[assetName]!.add(balance)
    }

    return all
  }, {})

const byAssetSelector = {
  id: 'byAsset',
  resultFunction,
  dependencies: [
    //
    { module: 'walletAccounts', selector: 'enabled' },
    { selector: 'getAccountAssetsBalanceSelector' },
  ],
} as const satisfies SelectorDefinition

export default byAssetSelector
