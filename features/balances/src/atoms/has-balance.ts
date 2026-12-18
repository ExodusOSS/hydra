import type { Storage } from '@exodus/storage-interface'
import type { HasBalanceAtom, BalancesAtom, BalancesAtomValue } from '../types.js'
import { compute, createStorageAtomFactory } from '@exodus/atoms'

// oxlint-disable-next-line no-restricted-imports -- Keep existing lodash behavior during the TypeScript migration.
import lodash from 'lodash'

const { flatMap, map } = lodash

// balancesAtom schema: { balances: { [walletAccount]: { [assetName]: { balance: NumberUnit } } } } }

const createComputedAtom = ({ balancesAtom }: { balancesAtom: BalancesAtom }) => {
  // oxlint-disable-next-line unicorn/no-object-as-default-parameter -- This selector keeps the existing empty-snapshot fallback.
  const selector = ({ balances }: BalancesAtomValue = { balances: {} }) => {
    const numberUnits = flatMap(balances, (value) => map(value, 'balance'))
    return numberUnits.some((numberUnit) => (numberUnit ? !numberUnit.isZero : false))
  }

  return compute({ atom: balancesAtom, selector })
}

const createHasBalanceAtom = ({
  balancesAtom,
  storage,
}: {
  balancesAtom: BalancesAtom
  storage: Storage<boolean>
}): HasBalanceAtom => {
  const storageAtom = createStorageAtomFactory({ storage })({
    key: 'hasBalance',
    defaultValue: false,
    isSoleWriter: true,
  })
  const computedAtom = createComputedAtom({ balancesAtom })
  // oxlint-disable-next-line @exodus/oxlint-plugin-hydra/no-eternal-subscription
  computedAtom.observe((value) => storageAtom.set(value))

  return storageAtom
}

export default createHasBalanceAtom
