import { createSelector } from 'reselect'
import assert from 'minimalistic-assert'

const MAX_CACHE_SIZE = 24

const selectorFactory =
  () =>
  ({ createAssetSourceActivitySelector, dedupExchange = true }) => {
    assert(
      createAssetSourceActivitySelector,
      'please provide createAssetSourceActivitySelector selector factory'
    )

    const cache = new Map()

    return ({ assetNames, walletAccounts, ...rest }) => {
      const key = `${assetNames.join(',')}_${walletAccounts.join(',')}_${JSON.stringify(rest)}`
      if (cache.has(key)) {
        const cached = cache.get(key)
        cache.delete(key)
        cache.set(key, cached)
        return cached
      }

      const selectors = []
      for (const assetName of assetNames) {
        for (const walletAccount of walletAccounts) {
          selectors.push(
            createAssetSourceActivitySelector({
              assetName,
              walletAccount,
              ...rest,
            })
          )
        }
      }

      const selector = createSelector(...selectors, (...activities) => {
        const ordersIncluded = new Set()
        const idsIncluded = new Set()
        const result = []
        for (const item of activities.flat()) {
          const orderId = dedupExchange ? item.order?.orderId : undefined
          if (orderId) {
            if (ordersIncluded.has(orderId)) continue
            ordersIncluded.add(orderId)
          }

          if (idsIncluded.has(item.id)) continue
          idsIncluded.add(item.id)
          const time = item.date.getTime()
          result.push({ item, time: Number.isNaN(time) ? -Infinity : time })
        }

        return result
          .sort((a, b) => (b.time === a.time ? 0 : b.time > a.time ? 1 : -1))
          .map(({ item }) => item)
      })

      cache.set(key, selector)
      if (cache.size > MAX_CACHE_SIZE) {
        cache.delete(cache.keys().next().value)
      }

      return selector
    }
  }

const createMultiActivitySelectorDefinition = {
  id: 'createMultiActivity',
  selectorFactory,
  dependencies: [],
}

export default createMultiActivitySelectorDefinition
