import type { Selectors } from '@exodus/redux-dependency-injection'

import type { AccountState, SliceState } from '../common.js'
import type {
  AssetSourceDataSelector,
  CreateReduxModuleHelperParams,
} from '../create-definitions.js'
import createReduxModuleHelper from '../create-definitions.js'

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false

const assertType = <T extends true>(_value: T): void => {
  /* type-only assertion */
}

describe('createReduxModuleHelper — type propagation', () => {
  type Balance = { balance: number; lastUpdated: number }

  const helper = createReduxModuleHelper<Balance>({
    slice: 'balances',
    createInitialPerAssetData: ({ asset }) => ({
      balance: 0,
      lastUpdated: Date.parse(asset.name) || 0,
    }),
    assetSourceDataSelectors: [
      { name: 'balance', selector: (assetData) => assetData?.balance ?? 0 },
      { name: 'lastUpdated', selector: (assetData) => assetData?.lastUpdated ?? 0 },
    ],
  })

  test('createInitialPerAssetData receives asset with `name`; consumer must return TAssetData', () => {
    assertType<
      Equal<
        Parameters<
          NonNullable<
            Parameters<typeof createReduxModuleHelper<Balance>>[0]['createInitialPerAssetData']
          >
        >[0]['asset']['name'],
        string
      >
    >(true)

    assertType<
      Equal<
        ReturnType<
          NonNullable<
            Parameters<typeof createReduxModuleHelper<Balance>>[0]['createInitialPerAssetData']
          >
        >,
        Balance
      >
    >(true)

    expect(typeof helper.createInitialState).toBe('function')
  })

  test('assetSourceDataSelectors[].selector receives possibly absent TAssetData', () => {
    assertType<
      Equal<
        AssetSourceDataSelector<Balance>['selector'],
        (assetState: Balance | null | undefined) => unknown
      >
    >(true)
    expect(helper.selectorDefinitions.length).toBeGreaterThan(0)
  })

  test('helper.getAsset return type narrows to TAssetData when asset is provided', () => {
    type GetAssetReturn = ReturnType<typeof helper.getAsset>
    assertType<Equal<GetAssetReturn, Balance | null | undefined>>(true)
  })

  test('preserves selector names and each projection result for consumers', () => {
    const typedHelper = createReduxModuleHelper({
      slice: 'balances',
      createInitialPerAssetData: () => ({ balance: 0, lastUpdated: 0 }),
      assetSourceDataSelectors: [
        { name: 'balance', selector: (assetData) => assetData?.balance ?? 0 },
        { name: 'label', selector: (assetData) => String(assetData?.lastUpdated) },
      ],
    })
    const definition = {
      id: 'balances',
      type: 'redux-module',
      initialState: typedHelper.createInitialState(),
      eventReducers: {},
      selectorDefinitions: typedHelper.selectorDefinitions,
    } as const
    type PublicSelectors = Selectors<typeof definition>['balances']
    assertType<Equal<ReturnType<PublicSelectors['exodus_0']>, AccountState<Balance>>>(true)
    assertType<
      Equal<
        ReturnType<ReturnType<PublicSelectors['createAssetSourceSelector']>>,
        Balance | null | undefined
      >
    >(true)
    assertType<
      Equal<ReturnType<ReturnType<PublicSelectors['createAssetSourceBalanceSelector']>>, number>
    >(true)
    assertType<
      Equal<ReturnType<ReturnType<PublicSelectors['createAssetSourceLabelSelector']>>, string>
    >(true)
    assertType<
      Equal<
        ReturnType<PublicSelectors['activeAccountAssetsBalanceSelector']>,
        Record<string, number>
      >
    >(true)
    assertType<
      Equal<ReturnType<PublicSelectors['activeAccountAssetsLabelSelector']>, Record<string, string>>
    >(true)
    expect(
      typedHelper.getAsset(typedHelper.createInitialState(), 'exodus_0', { name: 'bitcoin' })
    ).toEqual({ balance: 0, lastUpdated: 0 })
  })

  test('preserves projections with explicit data and asset types', () => {
    type Asset = { name: string; initialBalance: number }
    const typedHelper = createReduxModuleHelper<Balance, Asset>()({
      slice: 'balances',
      createInitialPerAssetData: ({ asset }) => ({
        balance: asset.initialBalance,
        lastUpdated: 0,
      }),
      assetSourceDataSelectors: [
        { name: 'balance', selector: (assetData) => assetData?.balance ?? 0 },
        { name: 'label', selector: (assetData) => String(assetData?.lastUpdated) },
      ],
    })
    const definition = {
      id: 'balances',
      type: 'redux-module',
      initialState: typedHelper.createInitialState(),
      eventReducers: {},
      selectorDefinitions: typedHelper.selectorDefinitions,
    } as const
    type PublicSelectors = Selectors<typeof definition>['balances']
    assertType<
      Equal<ReturnType<ReturnType<PublicSelectors['createAssetSourceBalanceSelector']>>, number>
    >(true)
    assertType<
      Equal<ReturnType<ReturnType<PublicSelectors['createAssetSourceLabelSelector']>>, string>
    >(true)
    const asset: Asset = { name: 'bitcoin', initialBalance: 42 }
    expect(typedHelper.getAsset(typedHelper.createInitialState(), 'exodus_0', asset)).toEqual({
      balance: 42,
      lastUpdated: 0,
    })
  })

  test('omitted projections match across call forms and missing initial data stays optional', () => {
    const emptyHelper = createReduxModuleHelper<Balance>({ slice: 'balances' })
    const curriedEmptyHelper = createReduxModuleHelper<Balance>()({ slice: 'balances' })
    assertType<Equal<typeof curriedEmptyHelper, typeof emptyHelper>>(true)
    assertType<Equal<ReturnType<typeof emptyHelper.getAsset>, Balance | null | undefined>>(true)
    expect(
      emptyHelper.getAsset(emptyHelper.createInitialState(), 'exodus_0', { name: 'bitcoin' })
    ).toBeUndefined()
  })

  test('projection result includes absent data when no initial data exists', () => {
    const projectedHelper = createReduxModuleHelper<Balance>()({
      slice: 'balances',
      assetSourceDataSelectors: [{ name: 'balance', selector: (assetData) => assetData?.balance }],
    })
    const definition = {
      id: 'balances',
      type: 'redux-module',
      initialState: projectedHelper.createInitialState(),
      eventReducers: {},
      selectorDefinitions: projectedHelper.selectorDefinitions,
    } as const
    type PublicSelectors = Selectors<typeof definition>['balances']
    assertType<
      Equal<
        ReturnType<ReturnType<PublicSelectors['createAssetSourceBalanceSelector']>>,
        number | undefined
      >
    >(true)
    createReduxModuleHelper<Balance>()({
      slice: 'balances',
      assetSourceDataSelectors: [
        // @ts-expect-error — asset data may be absent
        { name: 'balance', selector: (assetData) => assetData.balance },
      ],
    })
    expect(projectedHelper.selectorDefinitions.length).toBeGreaterThan(0)
  })

  test('initial state accepts any wallet account in reducers', () => {
    let state = helper.createInitialState()
    const walletAccount: string = 'exodus_1'
    state = helper.setLoaded(state, walletAccount)
    state = helper.setAccounts(state, { exodus_0: {}, [walletAccount]: {} })
    assertType<Equal<typeof state, SliceState<Balance>>>(true)
    expect(state[walletAccount]?.loaded).toBe(true)
  })

  test('two-call form accepts widely typed params', () => {
    const params: CreateReduxModuleHelperParams<Balance> = { slice: 'balances' }
    const maybeProjections: AssetSourceDataSelector<Balance>[] | undefined = undefined
    const wideHelper = createReduxModuleHelper<Balance>()(params)
    const optionalHelper = createReduxModuleHelper<Balance>()({
      slice: 'balances',
      assetSourceDataSelectors: maybeProjections,
    })
    assertType<Equal<typeof wideHelper, ReturnType<typeof createReduxModuleHelper<Balance>>>>(true)
    expect(typeof optionalHelper.createInitialState).toBe('function')
  })

  test('rejects mismatched per-asset shape at consumer site', () => {
    createReduxModuleHelper<Balance>({
      slice: 'balances',
      // @ts-expect-error — wrong return type for createInitialPerAssetData
      createInitialPerAssetData: () => ({ wrongKey: 'oops' }),
    })

    createReduxModuleHelper<Balance>({
      slice: 'balances',
      createInitialPerAssetData: () => ({ balance: 0, lastUpdated: 0 }),
      assetSourceDataSelectors: [
        // @ts-expect-error — selector reads a key not present on Balance
        { name: 'missing', selector: (assetData) => assetData.missingKey },
      ],
    })
    expect(true).toBe(true)
  })
})
