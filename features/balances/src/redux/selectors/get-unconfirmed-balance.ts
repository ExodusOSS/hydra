import type { TxSet } from '@exodus/models'
import type { SelectorDefinition } from '@exodus/redux-dependency-injection'
import type { Source, Selector, Asset, GetAsset, GetTxs } from '../types.js'

import memoize from '../memoize.js'
import { createSelector } from 'reselect'

export const getUnconfirmedBalance = ({ asset, txs }: { asset: Asset; txs: TxSet }) => {
  let result = asset.currency.ZERO

  for (const tx of txs) {
    const isIncommingTX = !tx.sent
    const isUnconfirmed = !tx.failed && tx.pending

    if (isUnconfirmed && isIncommingTX) {
      result = result.add(tx.coinAmount!)
    }
  }

  return result
}

const selectorFactory = (
  getAssetSelector: Selector<GetAsset>,
  createAssetSourceSelector: Selector<GetTxs>
) =>
  createSelector(getAssetSelector, createAssetSourceSelector, (getAsset, getTxs) =>
    memoize(
      ({ assetName, walletAccount }: Source) =>
        getUnconfirmedBalance({
          asset: getAsset(assetName)!,
          txs: getTxs({ assetName, walletAccount }),
        }),
      ({ assetName, walletAccount }: Source) => [assetName, walletAccount].join('-')
    )
  )

const getUnconfirmedBalanceSelectorDefinition = {
  id: 'getUnconfirmedBalance',
  selectorFactory,
  dependencies: [
    { module: 'assets', selector: 'getAsset' },
    { module: 'txLog', selector: 'createAssetSourceSelectorOld' },
  ],
} as const satisfies SelectorDefinition

export default getUnconfirmedBalanceSelectorDefinition
