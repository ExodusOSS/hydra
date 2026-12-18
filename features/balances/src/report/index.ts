import type { Definition } from '@exodus/dependency-types'
import type { BalancesAtom } from '../types.js'
import type { ReadonlyAtom } from '@exodus/atoms'
import type { WalletAccount } from '@exodus/models'
import { SafeError } from '@exodus/errors'
import { memoize } from '@exodus/basic-utils'
import { z } from '@exodus/zod'

const createBalancesReport = ({
  enabledWalletAccountsAtom,
  balancesAtom,
}: {
  enabledWalletAccountsAtom: ReadonlyAtom<Record<string, WalletAccount>>
  balancesAtom: BalancesAtom
}) => ({
  namespace: 'balances',
  export: async ({ walletExists, isLocked }: ExportParams = Object.create(null)) => {
    if (!walletExists || isLocked) return null

    let walletAccounts
    let balances

    try {
      ;[walletAccounts, { balances }] = await Promise.all([
        enabledWalletAccountsAtom.get(),
        balancesAtom.get(),
      ])
    } catch (error) {
      // allow: SafeError accepts arbitrary thrown values at runtime; narrowing or rewrapping changes forwarded error identity.
      return { error: SafeError.from(error as Parameters<typeof SafeError.from>[0]) }
    }

    return Object.keys(walletAccounts)
      .filter((key) => balances[key] && walletAccounts[key]!.source !== 'ftx')
      .reduce<Record<string, { balances: Record<string, string> }>>((data, key) => {
        const reportBalances = Object.fromEntries(
          Object.entries(balances[key]!)
            .filter(([_, value]) => !value.balance!.isZero)
            .map(([key, value]) => {
              return [key, value.balance!.toDefaultString({ unit: true })]
            })
        )

        data[key] = { balances: reportBalances }
        return data
      }, {})
  },
  getSchema: memoize(() =>
    z
      .record(
        z.union([
          z
            .object({
              balances: z.record(z.string(), z.string()),
            })
            .strict(),
          z.instanceof(SafeError),
        ])
      )
      .nullable()
  ),
})

const balancesReportDefinition = {
  id: 'balancesReport',
  type: 'report',
  factory: createBalancesReport,
  dependencies: ['enabledWalletAccountsAtom', 'balancesAtom'],
  public: true,
} as const satisfies Definition

type ExportParams = { walletExists?: boolean; isLocked?: boolean }

export default balancesReportDefinition
