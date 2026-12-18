import type { FieldBalances } from '../../module/types.js'
import type { AccountBalancesState, Source, Selector, State } from '../types.js'
import type { SelectorDefinition } from '@exodus/redux-dependency-injection'

import memoize from '../memoize.js'
import { createSelector } from 'reselect'
import { MY_STATE } from '@exodus/redux-dependency-injection'

const EMPTY_BALANCES: FieldBalances = Object.create(null)

const selectorFactory = (selfSelector: Selector<State>) =>
  memoize(
    ({ assetName, walletAccount }: Source) =>
      createSelector(
        selfSelector,
        (balances) =>
          // allow: account names exclude hasBalance; checking at runtime would change indexed-read semantics.
          (balances[walletAccount] as AccountBalancesState | undefined)?.data[assetName] ??
          EMPTY_BALANCES
      ),
    ({ assetName, walletAccount }: Source) => [assetName, walletAccount].join('-')
  )

const createBalancesSelectorDefinition = {
  id: 'createBalances',
  selectorFactory,
  dependencies: [{ selector: MY_STATE }],
} as const satisfies SelectorDefinition

export default createBalancesSelectorDefinition
