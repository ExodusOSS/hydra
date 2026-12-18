import { mapValues, memoize } from '@exodus/basic-utils'
import { createSelector } from 'reselect'
import { WalletAccount } from '@exodus/models'
import { MY_STATE } from '@exodus/redux-dependency-injection'
import type { SelectorDefinition } from '@exodus/redux-dependency-injection'

import {
  updateAccount,
  mergeAccountsData,
  setAccounts,
  setAsset,
  setLoaded,
  setLoading,
} from './common.js'
import type { AccountState, PerAssetData, SliceState } from './common.js'

function toFirstUpper<Value extends string>(value: Value): Capitalize<Value> {
  const first = value[0]
  // allow: TypeScript cannot infer that uppercasing the first character implements Capitalize<Value>.
  return (first ? first.toUpperCase() + value.slice(1) : '') as Capitalize<Value>
}

type AssetSourceKey = {
  walletAccount: string
  assetName: string
  network?: string
}
type ActiveAssetSourceKey = Omit<AssetSourceKey, 'walletAccount'> & { walletAccount?: string }
type Selector<State, Result> = (state: State) => Result

export interface AssetInstance {
  name: string
  baseAsset?: AssetInstance
}

type GetAssetInstance<TAsset extends AssetInstance = AssetInstance> = (assetName: string) => TAsset

type CreateInitialPerAssetDataArgs<TAssetData, TAsset extends AssetInstance = AssetInstance> = {
  state: SliceState<TAssetData>
  asset: TAsset
}

type CreateInitialPerAssetData<TAssetData, TAsset extends AssetInstance = AssetInstance> = (
  args: CreateInitialPerAssetDataArgs<TAssetData, TAsset>
) => TAssetData

// allow: the default projection result is consumer-defined; inferred projection tuples retain each concrete result.
export type AssetSourceDataSelector<TAssetData, Name extends string = string, Result = unknown> = {
  name: Name
  selector: (assetState: TAssetData | null | undefined) => Result
}

export type CreateReduxModuleHelperParams<
  TAssetData,
  TAsset extends AssetInstance = AssetInstance,
  Projections extends readonly AssetSourceDataSelector<TAssetData>[] =
    readonly AssetSourceDataSelector<TAssetData>[],
> = {
  slice: string
  createInitialPerAssetData?: CreateInitialPerAssetData<TAssetData, TAsset>
  assetSourceDataSelectors?: Projections
}

const getKeyFromAssetSource = ({
  walletAccount,
  assetName,
  network,
}: ActiveAssetSourceKey): string =>
  network ? `${walletAccount}.${assetName}.${network}` : `${walletAccount}.${assetName}`

function createStateHelperAndSelectors<
  TAssetData = PerAssetData[string],
  TAsset extends AssetInstance = AssetInstance,
  const Projections extends readonly AssetSourceDataSelector<TAssetData>[] =
    readonly AssetSourceDataSelector<TAssetData>[],
>({
  slice, // deprecated, unused
  createInitialPerAssetData,
  assetSourceDataSelectors,
}: CreateReduxModuleHelperParams<TAssetData, TAsset, Projections>) {
  type State = SliceState<TAssetData>
  type Account = AccountState<TAssetData>
  type Assets = PerAssetData<TAssetData>
  if (!slice) throw new Error('expected string "slice" - the top level state key')
  const initialPerAssetData: CreateInitialPerAssetData<TAssetData, TAsset> =
    createInitialPerAssetData ?? (() => undefined as TAssetData) // allow: fallback for legacy callers omitting createInitialPerAssetData; original JS returned undefined here.

  const createPerAccountState = (): Account => ({
    error: null,
    loaded: false,
    data: {},
  })

  const resetAccount = (state: State, walletAccount: string): State => {
    if (!walletAccount) throw new Error('expected walletAccount')

    return {
      ...state,
      [walletAccount]: createPerAccountState(),
    }
  }

  const resetAsset = (state: State, walletAccount: string, asset: TAsset): State =>
    setAsset(state, walletAccount, asset.name, initialPerAssetData({ state, asset }))

  const getAccount = (state: State, walletAccount: string): Account | undefined => {
    if (!walletAccount) throw new Error('expected walletAccount')
    return state[walletAccount]
  }

  const getAssets = (state: State, walletAccount: string): Assets | undefined => {
    if (!walletAccount) throw new Error('expected walletAccount')
    return state[walletAccount]?.data
  }

  const getAsset = (
    state: State,
    walletAccount: string,
    asset: AssetInstance | undefined
  ): TAssetData | null | undefined => {
    if (!walletAccount) throw new Error('expected walletAccount')
    if (!asset) {
      console.warn(
        'multi-account-redux: expected asset, returning null for backward compatibility, please investigate'
      )
      return null
    }

    const stored = getAssets(state, walletAccount)?.[asset.name]
    // allow: asset is an AssetInstance from the IoC graph; at runtime it carries TAsset's full shape because the IoC binds getAssetInstance to the consumer's asset module.
    return stored ?? initialPerAssetData({ state, asset: asset as TAsset })
  }

  const setLoadingError = (state: State, walletAccount: string, error: Account['error']): State => {
    const reset = resetAccount(state, walletAccount)
    return updateAccount(reset, walletAccount, { error, loading: false })
  }

  const createInitialState = (): State => ({
    [WalletAccount.DEFAULT_NAME]: createPerAccountState(),
  })

  const createAccountAssetsSelectorDefinition = {
    id: 'createAccountAssetsSelector',
    selectorFactory: <TState>(
      myStateSelector: Selector<TState, State>
    ): ((walletAccount: string) => Selector<TState, Assets | undefined>) =>
      memoize((walletAccount: string) =>
        createSelector(myStateSelector, (myState) => getAssets(myState, walletAccount))
      ),
    dependencies: [
      //
      { selector: MY_STATE },
    ],
  } as const

  const getAccountAssetsSelectorDefinition = {
    id: 'getAccountAssetsSelector',
    resultFunction: (myState: State) => (walletAccount: string) =>
      getAssets(myState, walletAccount),
    dependencies: [
      //
      { selector: MY_STATE },
    ],
  } as const

  const activeAccountAssetsSelectorDefinition = {
    id: 'activeAccountAssetsSelector',
    resultFunction: (myState: State, activeAccount: string) => getAssets(myState, activeAccount),
    dependencies: [
      //
      { selector: MY_STATE },
      { module: 'walletAccounts', selector: 'active' },
    ],
  } as const

  const createAssetSourceSelectorDefinition = {
    id: 'createAssetSourceSelector',
    selectorFactory: <TState>(
      myStateSelector: (state: TState) => State,
      getAssetInstanceSelector: (state: TState) => GetAssetInstance<TAsset>
    ): ((source: AssetSourceKey) => Selector<TState, TAssetData | null | undefined>) =>
      memoize(
        ({ walletAccount, assetName }: AssetSourceKey) =>
          createSelector(myStateSelector, getAssetInstanceSelector, (myState, getAssetInstance) =>
            getAsset(myState, walletAccount, getAssetInstance(assetName))
          ),
        getKeyFromAssetSource
      ),
    dependencies: [
      //
      { selector: MY_STATE },
      { module: 'assets', selector: 'getAsset' },
    ],
  } as const

  // `assetSelector` in old API
  const createAssetSourceSelectorOldDefinition = {
    id: 'createAssetSourceSelectorOld',
    resultFunction: (
      myState: State,
      activeWalletAccount: string,
      getAssetInstance: GetAssetInstance<TAsset>
    ) =>
      memoize(
        ({ walletAccount = activeWalletAccount, assetName }: ActiveAssetSourceKey) =>
          getAsset(myState, walletAccount, getAssetInstance(assetName)),
        getKeyFromAssetSource
      ),
    dependencies: [
      //
      { selector: MY_STATE },
      { module: 'walletAccounts', selector: 'active' },
      { module: 'assets', selector: 'getAsset' },
    ],
  } as const

  const createBaseAssetSourceSelectorOldDefinition = {
    id: 'createBaseAssetSourceSelectorOld',
    resultFunction: (
      myState: State,
      activeWalletAccount: string,
      getAssetInstance: GetAssetInstance<TAsset>
    ) =>
      memoize(
        ({ walletAccount, assetName }: AssetSourceKey) =>
          getAsset(myState, walletAccount, getAssetInstance(assetName).baseAsset),
        getKeyFromAssetSource
      ),
    dependencies: [
      //
      { selector: MY_STATE },
      { module: 'walletAccounts', selector: 'active' },
      { module: 'assets', selector: 'getAsset' },
    ],
  } as const

  const createBaseAssetSourceSelectorDefinition = {
    id: 'createBaseAssetSourceSelector',
    selectorFactory: <TState>(
      myStateSelector: (state: TState) => State,
      getAssetInstanceSelector: (state: TState) => GetAssetInstance<TAsset>
    ): ((source: AssetSourceKey) => Selector<TState, TAssetData | null | undefined>) =>
      memoize(
        ({ walletAccount, assetName }: AssetSourceKey) =>
          createSelector(myStateSelector, getAssetInstanceSelector, (myState, getAssetInstance) =>
            getAsset(myState, walletAccount, getAssetInstance(assetName).baseAsset)
          ),
        getKeyFromAssetSource
      ),
    dependencies: [
      //
      { selector: MY_STATE },
      { module: 'assets', selector: 'getAsset' },
    ],
  } as const

  // `getAssetSourceSelector` in old API
  // deprecated, use 'createGetActiveAssetSourceSelector' instead
  const createActiveAssetSourceSelectorOldDefinition = {
    id: 'createActiveAssetSourceSelectorOld',
    resultFunction: (
      activeWalletAccount: string,
      getAssetInstance: GetAssetInstance<TAsset>,
      myState: State
    ) =>
      memoize((assetName: string) =>
        getAsset(myState, activeWalletAccount, getAssetInstance(assetName))
      ),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { module: 'assets', selector: 'getAsset' },
      { selector: MY_STATE },
    ],
  } as const

  // `getActiveAccountAssetSelector` in old API
  const createActiveAssetSourceSelectorDefinition = {
    id: 'createActiveAssetSourceSelector',
    selectorFactory: <TState>(
      activeWalletAccountSelector: (state: TState) => string,
      getAssetInstanceSelector: (state: TState) => GetAssetInstance<TAsset>,
      myStateSelector: (state: TState) => State
    ): ((assetName: string) => Selector<TState, TAssetData | null | undefined>) =>
      memoize((assetName: string) =>
        createSelector(
          activeWalletAccountSelector,
          getAssetInstanceSelector,
          myStateSelector,
          (activeWalletAccount, getAssetInstance, myState) =>
            getAsset(myState, activeWalletAccount, getAssetInstance(assetName))
        )
      ),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { module: 'assets', selector: 'getAsset' },
      { selector: MY_STATE },
    ],
  } as const

  const createActiveBaseAssetSourceSelectorDefinition = {
    id: 'createActiveBaseAssetSourceSelector',
    selectorFactory: <TState>(
      activeWalletAccountSelector: (state: TState) => string,
      getAssetInstanceSelector: (state: TState) => GetAssetInstance<TAsset>,
      myStateSelector: (state: TState) => State
    ): ((assetName: string) => Selector<TState, TAssetData | null | undefined>) =>
      memoize((assetName: string) =>
        createSelector(
          activeWalletAccountSelector,
          getAssetInstanceSelector,
          myStateSelector,
          (activeWalletAccount, getAssetInstance, myState) =>
            getAsset(myState, activeWalletAccount, getAssetInstance(assetName).baseAsset)
        )
      ),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { module: 'assets', selector: 'getAsset' },
      { selector: MY_STATE },
    ],
  } as const

  // `loadingSelector` in old API
  // deprecated, prefer `createIsWalletAccountLoadingSelector` instead
  const createIsWalletAccountLoadingSelectorOldDefinition = {
    id: 'createIsWalletAccountLoadingSelectorOld',
    selectorFactory: <TState>(
      activeWalletAccountSelector: (state: TState) => string,
      myStateSelector: (state: TState) => State
    ): Selector<TState, (walletAccount?: string) => boolean> =>
      createSelector(
        activeWalletAccountSelector,
        myStateSelector,
        (activeWalletAccount, subState) =>
          (walletAccount: string = activeWalletAccount) =>
            Boolean(subState[walletAccount]?.loading)
      ),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { selector: MY_STATE },
    ],
  } as const

  const createIsWalletAccountLoadingSelectorDefinition = {
    id: 'createIsWalletAccountLoadingSelector',
    selectorFactory: <TState>(
      myStateSelector: Selector<TState, State>
    ): ((walletAccount: string) => Selector<TState, boolean>) =>
      memoize((walletAccount: string) =>
        createSelector(myStateSelector, (subState) =>
          Boolean(getAccount(subState, walletAccount)?.loading)
        )
      ),
    dependencies: [{ selector: MY_STATE }],
  } as const

  const isActiveWalletAccountLoadingDefinition = {
    id: 'isActiveWalletAccountLoading',
    resultFunction: (activeWalletAccount: string, subState: State) =>
      Boolean(subState[activeWalletAccount]?.loading),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { selector: MY_STATE },
    ],
  } as const

  // `loadedSelector` in old API
  const createIsWalletAccountLoadedSelectorOldDefinition = {
    id: 'createIsWalletAccountLoadedSelectorOld',
    resultFunction:
      (activeWalletAccount: string, subState: State) =>
      (walletAccount: string = activeWalletAccount) =>
        Boolean(subState[walletAccount]?.loaded),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { selector: MY_STATE },
    ],
  } as const

  // `createWalletAccountLoadedSelector` in old API
  const createIsWalletAccountLoadedSelectorDefinition = {
    id: 'createIsWalletAccountLoadedSelector',
    selectorFactory: <TState>(
      myStateSelector: Selector<TState, State>
    ): ((walletAccount: string) => Selector<TState, boolean>) =>
      memoize((walletAccount: string) =>
        createSelector(myStateSelector, (subState) =>
          Boolean(getAccount(subState, walletAccount)?.loaded)
        )
      ),
    dependencies: [{ selector: MY_STATE }],
  } as const

  const isActiveWalletAccountLoadedDefinition = {
    id: 'isActiveWalletAccountLoaded',
    resultFunction: (activeWalletAccount: string, subState: State) =>
      Boolean(subState[activeWalletAccount]?.loaded),
    dependencies: [
      //
      { module: 'walletAccounts', selector: 'active' },
      { selector: MY_STATE },
    ],
  } as const

  const createProjectedDefinitions = <Name extends string, Result>({
    name,
    selector,
  }: AssetSourceDataSelector<TAssetData, Name, Result>) => {
    const accountMapper = (accountAssets: Assets | undefined) =>
      mapValues(accountAssets ?? {}, (assetState) => selector(assetState))

    return [
      {
        id: `createAccountAssets${toFirstUpper(name)}Selector`,
        selectorFactory: <TState>(
          createAccountAssetsSelector: (
            walletAccount: string
          ) => (state: TState) => Assets | undefined
        ): ((walletAccount: string) => Selector<TState, Record<string, Result>>) =>
          memoize((walletAccount: string) =>
            createSelector(createAccountAssetsSelector(walletAccount), accountMapper)
          ),
        dependencies: [
          //
          { selector: 'createAccountAssetsSelector' },
        ],
      },
      {
        id: `activeAccountAssets${toFirstUpper(name)}Selector`,
        resultFunction: accountMapper,
        dependencies: [
          //
          { selector: 'activeAccountAssetsSelector' },
        ],
      },
      {
        id: `getAccountAssets${toFirstUpper(name)}Selector`,
        resultFunction: (getAccountAssets: (walletAccount: string) => Assets | undefined) =>
          memoize((walletAccount: string) => accountMapper(getAccountAssets(walletAccount))),
        dependencies: [
          //
          { selector: 'getAccountAssetsSelector' },
        ],
      },
      {
        id: `createAssetSource${toFirstUpper(name)}Selector`,
        selectorFactory: <TState>(
          createAssetSourceSelector: (
            key: AssetSourceKey
          ) => (state: TState) => TAssetData | null | undefined
        ): ((source: AssetSourceKey) => Selector<TState, Result>) =>
          memoize(
            (assetSource: AssetSourceKey) =>
              createSelector(createAssetSourceSelector(assetSource), (sourceData) =>
                selector(sourceData)
              ),
            getKeyFromAssetSource
          ),
        dependencies: [
          //
          { selector: 'createAssetSourceSelector' },
        ],
      },
      {
        id: `createActiveAssetSource${toFirstUpper(name)}Selector`,
        selectorFactory: <TState>(
          createActiveAssetSourceSelector: (
            assetName: string
          ) => (state: TState) => TAssetData | null | undefined
        ): ((assetName: string) => Selector<TState, Result>) =>
          memoize((assetName: string) =>
            createSelector(createActiveAssetSourceSelector(assetName), (sourceData) =>
              selector(sourceData)
            )
          ),
        dependencies: [
          //
          { selector: 'createActiveAssetSourceSelector' },
        ],
      },
      {
        id: `getAssetSource${toFirstUpper(name)}Selector`,
        resultFunction: (
          getAssetSource: (key: AssetSourceKey) => TAssetData | null | undefined,
          activeWalletAccount: string
        ) =>
          memoize(
            ({ assetName, walletAccount = activeWalletAccount }: ActiveAssetSourceKey) =>
              selector(getAssetSource({ assetName, walletAccount })),
            getKeyFromAssetSource
          ),
        dependencies: [
          //
          { selector: 'createAssetSourceSelectorOld' },
          { module: 'walletAccounts', selector: 'active' },
        ],
      },
    ] as const
  }

  type ProjectedDefinition<Projection> =
    Projection extends AssetSourceDataSelector<TAssetData, infer Name, infer Result>
      ? ReturnType<typeof createProjectedDefinitions<Name, Result>>[number]
      : never

  // allow: flatMap widens heterogeneous projection results; each generated definition retains its own name/result pair.
  const withAssetSourceDataSelectors = (assetSourceDataSelectors ?? []).flatMap(
    createProjectedDefinitions
  ) as ProjectedDefinition<Projections[number]>[]

  return {
    // init
    createInitialState,
    // per-account
    getAccount,
    updateAccount,
    mergeAccountsData,
    setAccounts,
    resetAccount,
    setLoaded,
    setLoading,
    setLoadingError,
    getAssets,
    // per-asset
    getAsset,
    setAsset,
    resetAsset,
    // definitions
    selectorDefinitions: [
      createAssetSourceSelectorDefinition,
      createAssetSourceSelectorOldDefinition,
      createBaseAssetSourceSelectorDefinition,
      createBaseAssetSourceSelectorOldDefinition,
      createActiveAssetSourceSelectorOldDefinition,
      createActiveAssetSourceSelectorDefinition,
      createActiveBaseAssetSourceSelectorDefinition,
      createIsWalletAccountLoadingSelectorOldDefinition,
      createIsWalletAccountLoadingSelectorDefinition,
      createIsWalletAccountLoadedSelectorOldDefinition,
      createIsWalletAccountLoadedSelectorDefinition,
      isActiveWalletAccountLoadingDefinition,
      isActiveWalletAccountLoadedDefinition,
      createAccountAssetsSelectorDefinition,
      activeAccountAssetsSelectorDefinition,
      getAccountAssetsSelectorDefinition,
      ...withAssetSourceDataSelectors,
    ] as const satisfies readonly SelectorDefinition[],
  }
}

type TypedReduxModuleHelper<TAssetData, TAsset extends AssetInstance> = {
  <const Projections extends readonly AssetSourceDataSelector<TAssetData>[]>(
    params: CreateReduxModuleHelperParams<TAssetData, TAsset, Projections> & {
      assetSourceDataSelectors: Projections
    }
  ): ReturnType<typeof createStateHelperAndSelectors<TAssetData, TAsset, Projections>>
  (
    params: CreateReduxModuleHelperParams<TAssetData, TAsset, readonly []>
  ): ReturnType<typeof createStateHelperAndSelectors<TAssetData, TAsset, readonly []>>
  (
    params: CreateReduxModuleHelperParams<TAssetData, TAsset>
  ): ReturnType<typeof createStateHelperAndSelectors<TAssetData, TAsset>>
}

// A default projection tuple prevents contextual inference for unannotated selectors.
function createReduxModuleHelper<
  TAssetData,
  TAsset extends AssetInstance,
  const Projections extends readonly AssetSourceDataSelector<TAssetData>[],
>(
  params: CreateReduxModuleHelperParams<TAssetData, TAsset, Projections> & {
    assetSourceDataSelectors: Projections
  }
): ReturnType<typeof createStateHelperAndSelectors<TAssetData, TAsset, Projections>>
function createReduxModuleHelper<
  TAssetData = PerAssetData[string],
  TAsset extends AssetInstance = AssetInstance,
>(
  params: CreateReduxModuleHelperParams<TAssetData, TAsset, readonly []>
): ReturnType<typeof createStateHelperAndSelectors<TAssetData, TAsset, readonly []>>
// Fix explicit data/asset types in one call, then infer projections in the next.
function createReduxModuleHelper<
  TAssetData,
  TAsset extends AssetInstance = AssetInstance,
>(): TypedReduxModuleHelper<TAssetData, TAsset>
// Legacy explicit type arguments preserve compatibility but cannot infer projection types.
function createReduxModuleHelper<
  TAssetData = PerAssetData[string],
  TAsset extends AssetInstance = AssetInstance,
>(
  params: CreateReduxModuleHelperParams<TAssetData, TAsset>
): ReturnType<typeof createStateHelperAndSelectors<TAssetData, TAsset>>
function createReduxModuleHelper<
  TAssetData = PerAssetData[string],
  TAsset extends AssetInstance = AssetInstance,
  const Projections extends readonly AssetSourceDataSelector<TAssetData>[] =
    readonly AssetSourceDataSelector<TAssetData>[],
>(params?: CreateReduxModuleHelperParams<TAssetData, TAsset, Projections>) {
  if (params === undefined) {
    return <const InferredProjections extends readonly AssetSourceDataSelector<TAssetData>[]>(
      configuration: CreateReduxModuleHelperParams<TAssetData, TAsset, InferredProjections>
    ) => createStateHelperAndSelectors(configuration)
  }
  return createStateHelperAndSelectors(params)
}

export default createReduxModuleHelper
