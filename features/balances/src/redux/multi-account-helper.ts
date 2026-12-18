import type { BalanceAsset, FieldBalances } from '../module/types.js'
import { memoize } from '@exodus/basic-utils'
import { createReduxModuleHelper } from '@exodus/multi-account-redux'
import id from './id.js'

const createInitialPerAssetData: (params: { asset: BalanceAsset }) => FieldBalances = memoize(
  ({ asset }: { asset: BalanceAsset }) => ({
    balance: asset.currency.ZERO,
    total: asset.currency.ZERO,
  }),
  ({ asset }: { asset: BalanceAsset }) => asset.name
)

const helper = createReduxModuleHelper({
  slice: id,
  createInitialPerAssetData,
  assetSourceDataSelectors: [
    {
      name: 'balance',
      selector: (assetData: FieldBalances | null | undefined) => {
        if (!assetData) throw new Error('balances: no data for asset')
        return assetData.total
      },
    },
  ],
})

export const helperSelectorDefinitions = helper.selectorDefinitions

export default helper
