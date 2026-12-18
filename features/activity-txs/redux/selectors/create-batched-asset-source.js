// eslint-disable-next-line no-restricted-imports -- TODO: Fix this the next time the file is edited.
import lodash from 'lodash'
import { createSelector } from 'reselect'
import { Tx } from '@exodus/models'
import { memoize } from '@exodus/basic-utils'

const { get, groupBy, merge } = lodash

// TODO: Remove in the future.
// Batch swapping transactions using personal notes is no longer needed.
// Now, we write the `order.txsIds` array, which contains information about setup, swap transactions, and more.
// An order can be matched using any transaction ID from this array.
// Each transaction will match the order, but we can deduplicate them later using `order.id` to display single activity item
const collapseBatch = ({ batch, asset }) => {
  const isToken = asset.baseAsset.name !== asset.name

  const totalBatchValue = batch.reduce(
    (sum, otherTx) => sum.add(otherTx.coinAmount),
    asset.currency.ZERO
  )
  const totalBatchFee = batch.reduce(
    (sum, otherTx) => (otherTx.feeAmount ? sum.add(otherTx.feeAmount) : sum),
    (isToken ? asset.baseAsset : asset).currency.ZERO
  )
  const baseData = batch[0].data || Object.create(null)
  const batchedIds = batch.map((tx) => tx.txId)

  const txJSON = batch[0].toJSON()

  return Tx.fromJSON(
    merge(Object.create(null), txJSON, {
      coinAmount: totalBatchValue,
      coinName: asset.name,
      feeAmount: totalBatchFee,
      feeCoinName: asset.feeAsset.name,
      ...(batchedIds.length > 1 && {
        data: {
          ...baseData,
          batchedIds,
        },
      }),
    })
  )
}

const groupAndCollapseBatched = ({ txs, personalNotesWithBatchId, getAsset }) => {
  const firstBatchedIndex = txs.findIndex((tx) => personalNotesWithBatchId.get(tx.txId))
  if (firstBatchedIndex === -1) return txs

  const txsToGroup = firstBatchedIndex === 0 ? txs : txs.slice(firstBatchedIndex)
  const { NO_BATCH: unbatchedTransactions = [], ...batches } = groupBy(txsToGroup, (tx) =>
    get(personalNotesWithBatchId.get(tx.txId), 'dapp.batch.id', 'NO_BATCH')
  )
  const batchedTransactions = Object.values(batches).map((batch) => {
    const asset = getAsset(batch[0].coinName)
    return collapseBatch({ batch, asset })
  })

  return [...txs.slice(0, firstBatchedIndex), ...unbatchedTransactions, ...batchedTransactions]
}

const createBatchedAssetSourceSelectorDefinition = {
  id: 'createBatchedAssetSourceSelector',
  dependencies: [
    { selector: 'createLimitedAssetSourceSelector' },
    { module: 'personalNotes', selector: 'withBatchId', optional: true },
    { module: 'assets', selector: 'getAsset' },
  ],
  selectorFactory: (
    createLimitedAssetSourceSelector,
    personalNotesWithBatchIdSelector,
    getAssetSelector
  ) =>
    memoize(
      ({ assetName, walletAccount, limit }) =>
        personalNotesWithBatchIdSelector.isFallback
          ? createLimitedAssetSourceSelector({ assetName, walletAccount, limit })
          : createSelector(
              createLimitedAssetSourceSelector({ assetName, walletAccount, limit }),
              personalNotesWithBatchIdSelector,
              getAssetSelector,
              (txs, personalNotesWithBatchId, getAsset) => {
                return personalNotesWithBatchId.size > 0
                  ? groupAndCollapseBatched({ txs, personalNotesWithBatchId, getAsset })
                  : txs
              }
            ),
      ({ assetName, walletAccount, limit }) => `${assetName}_${walletAccount}_${limit}`
    ),
}

export default createBatchedAssetSourceSelectorDefinition
