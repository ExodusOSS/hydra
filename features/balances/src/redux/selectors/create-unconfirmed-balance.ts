import type { TxSet } from '@exodus/models'
import type { SelectorDefinition } from '@exodus/redux-dependency-injection'
import type { Source, Selector, CreateAssetSelector } from '../types.js'

import memoize from '../memoize.js'
import { createSelector } from 'reselect'
import { getUnconfirmedBalance } from './get-unconfirmed-balance.js'

const selectorFactory = (
  createAssetSelector: CreateAssetSelector,
  createAssetSourceSelector: (source: Source) => Selector<TxSet>
) =>
  memoize(
    ({ assetName, walletAccount }: Source) =>
      createSelector(
        createAssetSelector(assetName),
        createAssetSourceSelector({ assetName, walletAccount }),
        (asset, txs) => getUnconfirmedBalance({ asset: asset!, txs })
      ),
    ({ assetName, walletAccount }: Source) => [assetName, walletAccount].join('-')
  )

const createUnconfirmedBalanceSelectorDefinition = {
  id: 'createUnconfirmedBalance',
  selectorFactory,
  dependencies: [
    { module: 'assets', selector: 'createAssetSelector' },
    { module: 'txLog', selector: 'createAssetSourceSelector' },
  ],
} as const satisfies SelectorDefinition

export default createUnconfirmedBalanceSelectorDefinition
