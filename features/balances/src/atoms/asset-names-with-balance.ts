import type { BalancesAtom, BalancesAtomValue } from '../types.js'
import { compute } from '@exodus/atoms'

const setsAreEqual = <T>(setA: Set<T>, setB: Set<T>) => {
  if (setA.size !== setB.size) {
    return false
  }

  for (const item of setA) {
    if (!setB.has(item)) {
      return false
    }
  }

  return true
}

const createAssetNamesWithBalanceAtom = ({ balancesAtom }: { balancesAtom: BalancesAtom }) => {
  let previousValue = new Set<string>()
  const selector = ({ balances }: BalancesAtomValue) => {
    const assetsWithBalances = new Set<string>()

    Object.values(balances).forEach((accountBalances) => {
      Object.keys(accountBalances).forEach((assetName) => {
        if (!accountBalances[assetName]?.balance!.isZero) {
          assetsWithBalances.add(assetName)
        }
      })
    })

    if (!setsAreEqual(assetsWithBalances, previousValue)) {
      previousValue = assetsWithBalances
    }

    return previousValue
  }

  return compute({ atom: balancesAtom, selector })
}

export default createAssetNamesWithBalanceAtom
