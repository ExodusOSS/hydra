import type { ReadonlyAtom } from '@exodus/atoms'
import balancesDefinition from '../module/index.js'
import mockableBalancesDefinition from '../module/mockable-balances.js'

type Options = Parameters<typeof balancesDefinition.factory>[0]
type MockableOptions = Parameters<typeof mockableBalancesDefinition.factory>[0]

export const withReadonlyAvailableAssets = (
  options: Options,
  availableAssetNamesAtom: ReadonlyAtom<string[]>
) => balancesDefinition.factory({ ...options, availableAssetNamesAtom })

export const withPartialConfig = (options: Options) =>
  balancesDefinition.factory({ ...options, config: { balanceFields: ['total', 'spendable'] } })

export const withoutConfig = (options: Options) =>
  balancesDefinition.factory({ ...options, config: undefined })

export const withImportedBalances = (options: MockableOptions) =>
  mockableBalancesDefinition.factory({ ...options, config: { importReport: {} } })

export const withoutImportedBalances = (options: MockableOptions) =>
  // @ts-expect-error The report-backed module cannot load without an imported balance snapshot.
  mockableBalancesDefinition.factory({ ...options, config: {} })

export const withUndefinedImportedBalances = (options: MockableOptions) =>
  mockableBalancesDefinition.factory({
    ...options,
    // @ts-expect-error An optional report cannot supply the report-backed module.
    config: { ...options.config, importReport: undefined },
  })
