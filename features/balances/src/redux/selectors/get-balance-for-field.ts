import type { SelectorDefinition } from '@exodus/redux-dependency-injection'
import type { FieldSource, GetAsset, GetBalances } from '../types.js'

import memoize from '../memoize.js'
import defaultConfig from '../../default-config.js'

const { balanceFields } = defaultConfig

const resultFunction = (getAsset: GetAsset, getBalances: GetBalances) =>
  memoize(
    ({ assetName, walletAccount, field }: FieldSource) => {
      if (!balanceFields.includes(field)) {
        throw new Error(
          `Value '${field}' is not one of the valid fields '${balanceFields.join(', ')}'`
        )
      }

      return (
        getBalances({ assetName, walletAccount })?.[field] ?? getAsset(assetName)?.currency.ZERO
      )
    },
    ({ assetName, walletAccount, field }: FieldSource) =>
      [assetName, walletAccount, field].join('-')
  )

const getBalanceForFieldSelectorDefinition = {
  id: 'getBalanceForField',
  resultFunction,
  dependencies: [
    { module: 'assets', selector: 'getAsset' },
    { module: 'balances', selector: 'getBalances' },
  ],
} as const satisfies SelectorDefinition

export default getBalanceForFieldSelectorDefinition
