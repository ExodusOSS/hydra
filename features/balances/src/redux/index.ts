import type { ReduxModuleDefinition } from '@exodus/redux-dependency-injection'
import type { State, AccountSlices, AccountBalancesState } from './types.js'
import type { BalanceChanges, BalancesAtomValue } from '../types.js'
import id from './id.js'
import initialState from './initial-state.js'
import selectorDefinitions from './selectors/index.js'
import { mapValues } from '@exodus/basic-utils'

import { helperSelectorDefinitions } from './multi-account-helper.js'
import { setAccounts } from '@exodus/multi-account-redux'

const mergeChanges = (balancesState: State, changesByWalletAccount: BalanceChanges) => {
  return {
    ...balancesState,
    ...mapValues(changesByWalletAccount, (changesByAsset, walletAccount) => {
      // allow: wallet-account names cannot be the reserved hasBalance metadata key; narrowing with a runtime check would change error behavior.
      const accountState = balancesState?.[walletAccount] as AccountBalancesState | undefined
      if (!accountState) {
        return {
          loaded: true,
          error: null,
          data: mapValues(changesByAsset, (changesByField) =>
            mapValues(changesByField, (balanceField) => balanceField!.to)
          ),
        }
      }

      return {
        ...accountState,
        data: {
          ...accountState.data,
          ...mapValues(changesByAsset, (changesByField, assetName) => ({
            ...accountState.data[assetName],
            ...mapValues(changesByField, (balanceField) => balanceField!.to),
          })),
        },
      }
    }),
  }
}

const balancesReduxDefinition = {
  id,
  type: 'redux-module',
  initialState,
  eventReducers: {
    balances: (state: State, payload: BalancesAtomValue) => {
      const { hasBalance, ...walletAccountBalances } = state
      // allow: destructuring removed hasBalance; a string index cannot express that exclusion.
      const accountSlices = walletAccountBalances as AccountSlices
      const balancesLoaded = Object.values(accountSlices).every((value) => value.loaded)

      if (balancesLoaded && payload.changes && Object.keys(payload.changes).length > 0) {
        return mergeChanges(state, payload.changes)
      }

      return {
        hasBalance,
        ...setAccounts(
          // allow: setAccounts indexes wallet-account names only; hasBalance is preserved by its spread, so removing it would change behavior.
          state as AccountSlices,
          payload.balances
        ),
      }
    },
    hasBalance: (state: State, payload: boolean) => ({
      ...state,
      hasBalance: payload,
    }),
  },
  selectorDefinitions: [...helperSelectorDefinitions, ...selectorDefinitions],
} as const satisfies ReduxModuleDefinition<State>

export type { BalancesSelectors, State as BalancesState } from './types.js'

export default balancesReduxDefinition
