import type { AccountBalancesState, Source, Selector, State } from '../types.js'
import type { SelectorDefinition } from '@exodus/redux-dependency-injection'

import memoize from '../memoize.js'
import { createSelector } from 'reselect'
import { MY_STATE } from '@exodus/redux-dependency-injection'

const selectorFactory = (selfSelector: Selector<State>) =>
  createSelector(selfSelector, (balances) =>
    memoize(
      ({ assetName, walletAccount }: Source) => {
        return (
          // allow: account names exclude hasBalance; checking at runtime would change indexed-read semantics.
          (balances[walletAccount] as AccountBalancesState | undefined)?.data[assetName]
        )
      },
      ({ assetName, walletAccount }: Source) => [assetName, walletAccount].join('-')
    )
  )

const getBalancesSelectorDefinition = {
  id: 'getBalances',
  selectorFactory,
  dependencies: [{ selector: MY_STATE }],
} as const satisfies SelectorDefinition

export default getBalancesSelectorDefinition
