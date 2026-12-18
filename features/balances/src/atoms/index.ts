import type { Definition } from '@exodus/dependency-types'
import createAssetNamesWithBalanceAtom from './asset-names-with-balance.js'
import createAssetsWithBalanceCountAtom from './assets-with-balance-count.js'
import createBalancesAtom from './balances.js'
import createFundedWalletAccountsAtom from './funded-wallet-accounts.js'
import createHasBalanceAtom from './has-balance.js'
import createAssetsTotalWalletAmountsAtom from './asset-total-wallet-amounts.js'

export const balancesAtomDefinition = {
  id: 'balancesAtom',
  type: 'atom',
  factory: createBalancesAtom,
  dependencies: [],
  public: true,
} as const satisfies Definition

export const hasBalanceAtomDefinition = {
  id: 'hasBalanceAtom',
  type: 'atom',
  factory: createHasBalanceAtom,
  dependencies: ['balancesAtom', 'storage'],
  public: true,
} as const satisfies Definition

export const fundedWalletAccountsAtomDefinition = {
  id: 'fundedWalletAccountsAtom',
  type: 'atom',
  factory: createFundedWalletAccountsAtom,
  dependencies: ['balancesAtom', 'enabledWalletAccountsAtom'],
  public: true,
} as const satisfies Definition

export const assetNamesWithBalanceAtomDefinition = {
  id: 'assetNamesWithBalanceAtom',
  type: 'atom',
  factory: createAssetNamesWithBalanceAtom,
  dependencies: ['balancesAtom'],
  public: true,
} as const satisfies Definition

export const assetsWithBalanceCountAtomDefinition = {
  id: 'assetsWithBalanceCountAtom',
  type: 'atom',
  factory: createAssetsWithBalanceCountAtom,
  dependencies: ['assetNamesWithBalanceAtom'],
  public: true,
} as const satisfies Definition

export const assetsTotalWalletAmountsDefinition = {
  id: 'assetsTotalWalletAmountsAtom',
  type: 'atom',
  factory: createAssetsTotalWalletAmountsAtom,
  dependencies: ['balancesAtom'],
  public: true,
} as const satisfies Definition
