import type { AssetTotalWalletAmountsAtom, BalancesAtom, BalancesAtomValue } from '../types.js'
import type NumberUnit from '@exodus/currency'
import { compute } from '@exodus/atoms'

const numberUnitMapsAreEqual = (mapA: Map<string, NumberUnit>, mapB: Map<string, NumberUnit>) => {
  if (mapA.size !== mapB.size) {
    return false
  }

  for (const [key, val] of mapA) {
    const itemB = mapB.get(key)
    if (!itemB || !itemB.equals(val)) {
      return false
    }
  }

  return true
}

const createAssetTotalWalletAmountsAtom = ({
  balancesAtom,
}: {
  balancesAtom: BalancesAtom
}): AssetTotalWalletAmountsAtom => {
  let previousValue = new Map<string, NumberUnit>()
  const selector = ({ balances }: BalancesAtomValue) => {
    const assetsWithBalances = new Map<string, NumberUnit>()

    Object.values(balances).forEach((accountBalances) => {
      Object.keys(accountBalances).forEach((assetName) => {
        const accountAssetBalance = accountBalances[assetName]?.balance
        if (accountAssetBalance) {
          if (assetsWithBalances.has(assetName)) {
            const currentAssetBalance = assetsWithBalances.get(assetName)!
            assetsWithBalances.set(assetName, accountAssetBalance.add(currentAssetBalance))
          } else {
            assetsWithBalances.set(assetName, accountAssetBalance)
          }
        }
      })
    })

    if (!numberUnitMapsAreEqual(assetsWithBalances, previousValue)) {
      previousValue = assetsWithBalances
    }

    return previousValue
  }

  return compute({ atom: balancesAtom, selector })
}

export default createAssetTotalWalletAmountsAtom
