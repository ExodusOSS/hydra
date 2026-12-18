import type { BalanceFieldName, Balances as AssetBalances } from '@exodus/asset-types'
import type { Atom, ReadonlyAtom } from '@exodus/atoms'
import type NumberUnit from '@exodus/currency'

export type Balances = Partial<AssetBalances>

type WalletAccountName = string

type AssetName = string

export type BalancesByAssetSource = Record<WalletAccountName, Record<AssetName, Balances>>

export type BalanceChange = {
  from: NumberUnit
  to: NumberUnit
}

export type BalanceChanges = Record<
  WalletAccountName,
  Record<AssetName, Partial<Record<BalanceFieldName, BalanceChange>>>
>

export type BalancesAtomValue = {
  balances: BalancesByAssetSource
  changes?: BalanceChanges
}

export type BalancesAtom = Atom<BalancesAtomValue>

export type HasBalanceAtom = Omit<Atom<boolean>, 'set'> & {
  set(value: boolean | undefined): Promise<void>
  set(setter: (previous: boolean) => boolean | Promise<boolean>): Promise<void>
}
export type AssetTotalWalletAmountsAtom = ReadonlyAtom<Map<string, NumberUnit>>
export type FundedWalletAccountsAtom = ReadonlyAtom<Record<string, boolean>>
