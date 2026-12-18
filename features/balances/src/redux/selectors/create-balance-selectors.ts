import type {
  AccountBalancesState,
  Source,
  Selector,
  CreateAssetSelector,
  State,
} from '../types.js'
import type { SelectorDefinition } from '@exodus/redux-dependency-injection'

import memoize from '../memoize.js'
import { MY_STATE } from '@exodus/redux-dependency-injection'
import { createSelector } from 'reselect'

const createBalanceSelectorFactory = <const Id extends string>({
  field,
  id,
}: {
  field: string
  id: Id
}) => {
  const selectorFactory = (
    createAssetSelector: CreateAssetSelector,
    selfSelector: Selector<State>
  ) =>
    memoize(
      ({ assetName, walletAccount }: Source) =>
        createSelector(
          createAssetSelector(assetName),
          selfSelector,
          (asset, balances) =>
            // allow: account names exclude hasBalance; checking at runtime would change indexed-read semantics.
            (balances[walletAccount] as AccountBalancesState | undefined)?.data[assetName]?.[
              field
            ] ?? asset?.currency.ZERO
        ),
      ({ assetName, walletAccount, field }: Source & { field?: string }) =>
        [assetName, walletAccount, field].join('-')
    )

  return {
    id,
    selectorFactory,
    dependencies: [{ module: 'assets', selector: 'createAssetSelector' }, { selector: MY_STATE }],
  } as const satisfies SelectorDefinition
}

const fieldDefinitions = [
  // regenerate if there is a new balance field!!
  { id: 'createTotal', field: 'total' },
  { id: 'createBalance', field: 'balance' },
  { id: 'createSpendable', field: 'spendable' },
  { id: 'createSpendableBalance', field: 'spendableBalance' },
  { id: 'createUnconfirmedSent', field: 'unconfirmedSent' },
  { id: 'createUnconfirmedReceived', field: 'unconfirmedReceived' },
  { id: 'createUnspendable', field: 'unspendable' },
  { id: 'createWalletReserve', field: 'walletReserve' },
  { id: 'createNetworkReserve', field: 'networkReserve' },
  { id: 'createStaking', field: 'staking' },
  { id: 'createStaked', field: 'staked' },
  { id: 'createStakeable', field: 'stakeable' },
  { id: 'createUnstaking', field: 'unstaking' },
  { id: 'createUnstaked', field: 'unstaked' },
  { id: 'createRewards', field: 'rewards' },
  { id: 'createFrozen', field: 'frozen' },
] as const

type FieldId = (typeof fieldDefinitions)[number]['id']
type FieldDefinition = {
  [Id in FieldId]: ReturnType<typeof createBalanceSelectorFactory<Id>>
}[FieldId]
const createBalanceSelectors = fieldDefinitions.map(
  createBalanceSelectorFactory
  // allow: map merges literal IDs into one object type; the distributed union restores ID-keyed inference. Annotation and satisfies retain the merged union.
) as FieldDefinition[]

export default createBalanceSelectors
