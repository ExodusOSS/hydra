import type { Definition } from '@exodus/dependency-types'
import createBalancesAnalyticsPlugin from './analytics.js'
import createBalancesLifecyclePlugin from './lifecycle.js'

export const balancesLifecyclePluginDefinition = {
  id: 'balancesLifecyclePlugin',
  type: 'plugin',
  factory: createBalancesLifecyclePlugin,
  dependencies: ['balancesAtom', 'port', 'balances', 'hasBalanceAtom'],
  public: true,
} as const satisfies Definition

export const balancesAnalyticsPluginDefinition = {
  id: 'balancesAnalyticsPlugin',
  type: 'plugin',
  factory: createBalancesAnalyticsPlugin,
  dependencies: [
    'analytics',
    'hasBalanceAtom',
    'assetsWithBalanceCountAtom',
    'assetsTotalWalletAmountsAtom',
    'config?',
  ],
  public: true,
} as const satisfies Definition
