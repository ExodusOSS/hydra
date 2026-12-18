import type { FundedWalletAccountsAtom, BalancesAtom, BalancesAtomValue } from '../types.js'
import type { Atom, ReadonlyAtom } from '@exodus/atoms'
import type { WalletAccount } from '@exodus/models'
import { combine, compute, dedupe } from '@exodus/atoms'
import { mapValues } from '@exodus/basic-utils'

const computeFundedWalletAccounts = ({
  walletAccounts,
  balances,
}: {
  walletAccounts: Record<string, WalletAccount>
  balances: BalancesAtomValue
}) => {
  return mapValues(walletAccounts, (_, key) => {
    const walletAccountBalaces = balances.balances[key] || {}
    return Object.values(walletAccountBalaces).some(({ balance }) => !balance!.isZero)
  })
}

const createFundedWalletAccountsAtom = ({
  balancesAtom,
  enabledWalletAccountsAtom,
}: {
  balancesAtom: BalancesAtom
  enabledWalletAccountsAtom: ReadonlyAtom<Record<string, WalletAccount>>
}): FundedWalletAccountsAtom => {
  const walletAccountsBalanceAtom = combine({
    walletAccounts: enabledWalletAccountsAtom,
    balances: balancesAtom,
  })

  return dedupe(
    compute({
      atom: walletAccountsBalanceAtom,
      selector: computeFundedWalletAccounts,
      // allow: dedupe requires Atom even though only its get/observe surface is exposed; satisfies and annotation cannot add missing writable methods.
    }) as Atom<Record<string, boolean>>
  )
}

export default createFundedWalletAccountsAtom
