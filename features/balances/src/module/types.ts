import type { Atom, ReadonlyAtom, Logger } from '@exodus/atoms'
import type { TxSet, WalletAccount } from '@exodus/models'
import type { BaseAsset } from '@exodus/asset-types'
import type { BalancesAtomValue, BalancesByAssetSource } from '../types.js'
import type NumberUnit from '@exodus/currency'

export type FieldBalances = Record<string, NumberUnit>
export type BalanceFieldConfig = { name: string; legacyName?: string; default?: string }
export type BalancesConfig = {
  balanceFieldsConfig: BalanceFieldConfig[]
  balanceFields: string[]
  assetsToTrackForBalances: { assetName: string; analyticsName: string }[]
  importReport?: BalancesByAssetSource
}
export type AccountState = object
// allow: fee payloads are asset-plugin-defined and passed through unchanged; choosing one chain schema would reject other plugins.
export type FeeData = Record<string, unknown>
export type Metadata = {
  accountState?: AccountState | null
  txLogsByAssetName: Record<string, TxSet>
  feeData?: FeeData
}
export type Source = { walletAccount: string; assetName: string }
export type SourceUpdate = Source & Partial<Metadata>
export type MetadataChanges = {
  accountStateChanges?: Record<string, Record<string, AccountState>>
  txLogChanges?: Record<string, Record<string, TxSet>>
}
export type BalanceAsset = Pick<BaseAsset, 'name' | 'currency'> & {
  isCombined?: boolean
  baseAsset: BalanceAsset
  api: {
    features?: { balancesRequireFeeData?: boolean }
    createAccountState?: () => { create(): AccountState }
    getBalances(params: {
      asset: BalanceAsset
      accountState?: AccountState | null
      txLog?: TxSet
      feeData?: FeeData
    }): FieldBalances | undefined
  }
}
export type Options = {
  assetsAtom: ReadonlyAtom<{ value: Record<string, BalanceAsset> }>
  availableAssetNamesAtom: ReadonlyAtom<string[]>
  enabledWalletAccountsAtom: ReadonlyAtom<Record<string, WalletAccount>>
  config?: Partial<BalancesConfig>
  logger: Pick<Logger, 'log' | 'warn'>
  balancesAtom: Atom<BalancesAtomValue>
  blockchainMetadataAtom: ReadonlyAtom<
    MetadataChanges & {
      value: {
        txs: Record<string, Record<string, TxSet>>
        accountStates: Record<string, Record<string, AccountState>>
      }
    }
  >
  feeDataAtom: ReadonlyAtom<Record<string, FeeData>>
  errorTracking: { track(params: { error: Error }): void }
}

export interface BalancesModule {
  load(): Promise<void>
  stop(): void
}
