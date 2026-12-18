import { setupRedux } from '@exodus/redux-dependency-injection'
import type { Atom, ReadonlyAtom } from '@exodus/atoms'
import type NumberUnit from '@exodus/currency'
import balances from '../index.js'
import balancesRedux from '../redux/index.js'
import type { BalancesSelectors, BalancesState as State } from '../redux/index.js'
import { getUnconfirmedBalance } from '../redux/selectors/get-unconfirmed-balance.js'
import { TxSet } from '@exodus/models'

const configuredFeature = balances({ balanceFields: ['total'] })
// @ts-expect-error Configuration typos must not silently become ignored feature options.
balances({ balanceFields: ['total'], balanceField: ['spendable'] })
const balancesModule = configuredFeature.definitions[0].definition.factory
export type PublicModule = ReturnType<typeof balancesModule>

const { selectors } = setupRedux({ dependencies: [balancesRedux] })
const state = { balances: balancesRedux.initialState }
const source = { assetName: 'bitcoin', walletAccount: 'exodus_0' }
const slice: State = { hasBalance: false }
const sliceWithAccount: State = {
  hasBalance: true,
  exodus_0: { loaded: true, error: null, data: {} },
}

export const hasBalance: boolean = selectors.balances.hasBalance(state)
export const defaultAccountLoaded: boolean = selectors.balances.exodus_0(state).loaded
export const total: NumberUnit | undefined = selectors.balances.getTotal(state)(source)
export const createdTotal: NumberUnit | undefined = selectors.balances.createTotal(source)(state)
export const accountBalances = selectors.balances.getAccountAssetsBalanceSelector(state)('exodus_0')
export const publicSelectors: BalancesSelectors = selectors.balances
export const updatedSlice: State = balancesRedux.eventReducers.hasBalance(slice, true)
export const loadedSlice: State = balancesRedux.eventReducers.balances(sliceWithAccount, {
  balances: {},
})
// @ts-expect-error The metadata flag must be a boolean.
export const invalidSlice: State = { hasBalance: 'yes' }
// @ts-expect-error Unknown selector properties must be rejected, even without calling them.
export const nonexistentSelector = selectors.balances.nonexistent
// @ts-expect-error The exported selector type must reject unknown properties too.
export const nonexistentPublicSelector = publicSelectors.nonexistent
// @ts-expect-error Unconfirmed balances require an asset to determine the currency.
getUnconfirmedBalance({ asset: undefined, txs: TxSet.EMPTY })

const amountAtom = configuredFeature.definitions[8].definition.factory
export type AmountAtom = ReturnType<typeof amountAtom>
export const readOnlyAmountAtom = (atom: AmountAtom): ReadonlyAtom<Map<string, NumberUnit>> => atom
// @ts-expect-error Computed amounts cannot be written.
export const writableAmountAtom = (atom: AmountAtom): Atom<Map<string, NumberUnit>> => atom

const hasBalanceAtom = configuredFeature.definitions[4].definition.factory
export type HasBalanceValue = Awaited<ReturnType<ReturnType<typeof hasBalanceAtom>['get']>>
export const hasBalanceValue: HasBalanceValue = true
// @ts-expect-error Stored hasBalance values must be boolean.
export const invalidHasBalanceValue: HasBalanceValue = 'yes'

// These helpers do not default to the active wallet account.
// @ts-expect-error The source selector requires a wallet account.
selectors.balances.createAssetSourceSelector({ assetName: 'bitcoin' })
// @ts-expect-error The base asset source selector requires a wallet account.
selectors.balances.createBaseAssetSourceSelector({ assetName: 'bitcoin' })
// @ts-expect-error The projected source selector requires a wallet account.
selectors.balances.createAssetSourceBalanceSelector({ assetName: 'bitcoin' })
// @ts-expect-error This legacy base selector also requires a wallet account.
selectors.balances.createBaseAssetSourceSelectorOld(state)({ assetName: 'bitcoin' })

export const sourceBalances = selectors.balances.createAssetSourceSelector(source)(state)
export const baseBalances = selectors.balances.createBaseAssetSourceSelector(source)(state)
export const sourceAmount: NumberUnit | undefined =
  selectors.balances.createAssetSourceBalanceSelector(source)(state)
// @ts-expect-error Projected balance selectors must preserve NumberUnit results.
export const sourceAmountAsString: string =
  selectors.balances.createAssetSourceBalanceSelector(source)(state)
export const legacyBaseBalances = selectors.balances.createBaseAssetSourceSelectorOld(state)(source)
// These two helpers default to the active account.
export const activeSourceBalances = selectors.balances.createAssetSourceSelectorOld(state)({
  assetName: 'bitcoin',
})
export const activeSourceAmount = selectors.balances.getAssetSourceBalanceSelector(state)({
  assetName: 'bitcoin',
})
