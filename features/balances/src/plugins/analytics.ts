import type { HasBalanceAtom } from '../types.js'
import type { ReadonlyAtom } from '@exodus/atoms'
import type { BalancesConfig } from '../module/types.js'
import type NumberUnit from '@exodus/currency'
const createBalancesAnalyticsPlugin = ({
  analytics,
  hasBalanceAtom,
  assetsWithBalanceCountAtom,
  assetsTotalWalletAmountsAtom,
  config: { assetsToTrackForBalances },
}: {
  analytics: {
    requireDefaultEventProperties(keys: string[]): void
    setDefaultEventProperties(properties: Record<string, boolean | number>): void
  }
  hasBalanceAtom: Pick<HasBalanceAtom, 'get' | 'observe'>
  assetsWithBalanceCountAtom: ReadonlyAtom<number>
  assetsTotalWalletAmountsAtom: ReadonlyAtom<Map<string, NumberUnit>>
  config: Pick<BalancesConfig, 'assetsToTrackForBalances'>
}) => {
  let subscriptions: (() => void)[] = []

  const getAssetAmountFromNumberUnit = (unit: NumberUnit | undefined) => {
    if (!unit) return 0
    return unit.toDefaultNumber()
  }

  const onStart = () => {
    analytics.requireDefaultEventProperties(['hasBalance', 'numberOfAssets'])

    const unsubscribeBalanceAtom = hasBalanceAtom.observe((hasBalance) =>
      analytics.setDefaultEventProperties({ hasBalance })
    )

    const unsubscribeBalanceCountAtom = assetsWithBalanceCountAtom.observe((numberOfAssets) =>
      analytics.setDefaultEventProperties({ numberOfAssets })
    )

    const unsubscribeWalletAmountsAtom = assetsTotalWalletAmountsAtom.observe(async (balances) => {
      const assetBalances = assetsToTrackForBalances.reduce<Record<string, number>>((acc, obj) => {
        acc[obj.analyticsName] = getAssetAmountFromNumberUnit(balances.get(obj.assetName))
        return acc
      }, Object.create(null))
      analytics.setDefaultEventProperties(assetBalances)
    })

    subscriptions = [
      unsubscribeBalanceAtom,
      unsubscribeBalanceCountAtom,
      unsubscribeWalletAmountsAtom,
    ]
  }

  const onStop = () => {
    subscriptions.forEach((unsubscribe) => unsubscribe())
  }

  return { onStart, onStop }
}

export default createBalancesAnalyticsPlugin
