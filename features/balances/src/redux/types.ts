import type { Selectors } from '@exodus/redux-dependency-injection'
import type { AccountState, SliceState } from '@exodus/multi-account-redux'
import type { TxSet } from '@exodus/models'
import type { BalanceAsset, FieldBalances } from '../module/types.js'
import type selectorDefinitions from './selectors/index.js'
import type { helperSelectorDefinitions } from './multi-account-helper.js'
import type NumberUnit from '@exodus/currency'
export type Source = { assetName: string; walletAccount: string }
export type FieldSource = Source & { field: string }
// allow: root state is supplied by each SDK consumer; selectors read only their injected slice. A concrete root would couple this package to one app.
export type Selector<T> = (state: unknown) => T
export type Asset = BalanceAsset & { feeAsset: { currency: BalanceAsset['currency'] } }
export type GetAsset = (name: string) => Asset | undefined
export type CreateAssetSelector = (name: string) => Selector<Asset | undefined>
export type GetBalances = (source: Source) => FieldBalances | undefined
export type GetBalance = (source: Source) => NumberUnit | undefined
export type GetBalanceForField = (source: FieldSource) => NumberUnit | undefined
export type GetTxs = (source: Source) => TxSet
export type AccountBalancesState = AccountState<FieldBalances>
export type AccountSlices = SliceState<FieldBalances>
export type State = {
  hasBalance: boolean
  [key: string]: AccountBalancesState | boolean
}
export type InitialState = {
  hasBalance: boolean
  exodus_0: AccountBalancesState
}

export type BalancesSelectors<RootState = { balances: InitialState }> = Selectors<
  {
    id: 'balances'
    type: 'redux-module'
    initialState: InitialState
    eventReducers: Record<string, never>
    selectorDefinitions: readonly (
      | (typeof helperSelectorDefinitions)[number]
      | (typeof selectorDefinitions)[number]
    )[]
  },
  RootState
>['balances']
