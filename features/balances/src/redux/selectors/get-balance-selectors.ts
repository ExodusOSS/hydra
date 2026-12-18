import type { SelectorDefinition } from '@exodus/redux-dependency-injection'
import type { Source, GetBalanceForField } from '../types.js'

import memoize from '../memoize.js'

const createResultFunction = (field: string) => (getBalanceForField: GetBalanceForField) =>
  memoize(
    ({ assetName, walletAccount }: Source) => {
      return getBalanceForField({ assetName, walletAccount, field })
    },
    ({ assetName, walletAccount }: Source) => [assetName, walletAccount].join('-')
  )

const getBalanceSelectorFactory = <const Id extends string>({
  field,
  id,
}: {
  field: string
  id: Id
}) => {
  return {
    id,
    resultFunction: createResultFunction(field),
    dependencies: [{ module: 'balances', selector: 'getBalanceForField' }],
  } as const satisfies SelectorDefinition
}

const fieldDefinitions = [
  // regenerate if there is a new balance field!!
  { id: 'getTotal', field: 'total' },
  { id: 'getBalance', field: 'balance' },
  { id: 'getSpendable', field: 'spendable' },
  { id: 'getSpendableBalance', field: 'spendableBalance' },
  { id: 'getUnconfirmedSent', field: 'unconfirmedSent' },
  { id: 'getUnconfirmedReceived', field: 'unconfirmedReceived' },
  { id: 'getUnspendable', field: 'unspendable' },
  { id: 'getWalletReserve', field: 'walletReserve' },
  { id: 'getNetworkReserve', field: 'networkReserve' },
  { id: 'getStaking', field: 'staking' },
  { id: 'getStaked', field: 'staked' },
  { id: 'getStakeable', field: 'stakeable' },
  { id: 'getUnstaking', field: 'unstaking' },
  { id: 'getUnstaked', field: 'unstaked' },
  { id: 'getRewards', field: 'rewards' },
  { id: 'getFrozen', field: 'frozen' },
] as const

type FieldId = (typeof fieldDefinitions)[number]['id']
type FieldDefinition = {
  [Id in FieldId]: ReturnType<typeof getBalanceSelectorFactory<Id>>
}[FieldId]
// allow: Array.map widens the literal id union into one object; this distribution restores each existing field definition for ID-keyed selector inference, without changing the mapped runtime values.
const getBalanceSelectors = fieldDefinitions.map(getBalanceSelectorFactory) as FieldDefinition[]

export default getBalanceSelectors
