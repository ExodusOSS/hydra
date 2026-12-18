import type { BalancesConfig, BalanceFieldConfig } from './module/types.js'

const balanceFieldsConfig: BalanceFieldConfig[] = [
  { name: 'total', legacyName: 'balance', default: 'zero' },
  { name: 'spendable', legacyName: 'spendableBalance', default: 'total' },
  { name: 'unconfirmedSent', default: 'zero' },
  { name: 'unconfirmedReceived', default: 'zero' },
  { name: 'unspendable', default: 'zero' },
  { name: 'walletReserve', default: 'zero' },
  { name: 'networkReserve', default: 'zero' },
  { name: 'staking', default: 'zero' },
  { name: 'staked', default: 'zero' },
  { name: 'stakeable', default: 'zero' },
  { name: 'unstaking', default: 'zero' },
  { name: 'unstaked', default: 'zero' },
  { name: 'rewards', default: 'zero' },
  { name: 'frozen', default: 'zero' },
]

const config: BalancesConfig = {
  balanceFieldsConfig,
  balanceFields: balanceFieldsConfig
    .flatMap((fieldConfig) => [fieldConfig.name, fieldConfig.legacyName])
    // oxlint-disable-next-line unicorn/prefer-native-coercion-functions -- The predicate also narrows out undefined for TypeScript.
    .filter((field): field is string => Boolean(field)), // wallets can reduce the number of exposed fields,
  assetsToTrackForBalances: [],
}

export default config
