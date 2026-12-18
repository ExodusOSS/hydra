import type { BalancesModule } from '../module/types.js'
import type { HasBalanceAtom, BalancesAtom, BalancesAtomValue } from '../types.js'
import type { Port } from '@exodus/atoms'
import { createAtomObserver } from '@exodus/atoms'

const createBalancesLifecyclePlugin = ({
  balancesAtom,
  port,
  balances,
  hasBalanceAtom,
}: {
  balancesAtom: BalancesAtom
  port: Port<BalancesAtomValue | boolean | undefined>
  balances: BalancesModule
  hasBalanceAtom: HasBalanceAtom
}) => {
  const balancesAtomObserver = createAtomObserver({
    port,
    atom: balancesAtom,
    event: 'balances',
  })

  const hasBalanceAtomObserver = createAtomObserver({
    port,
    atom: hasBalanceAtom,
    event: 'hasBalance',
  })

  const onLoad = () => {
    hasBalanceAtomObserver.start()
    balancesAtomObserver.start()

    void balances.load()
  }

  const onStop = () => {
    balancesAtomObserver.unregister()
    hasBalanceAtomObserver.unregister()
    balances.stop()
  }

  const onClear = async () => {
    await hasBalanceAtom.set(undefined)
  }

  return {
    onLoad,
    onStop,
    onClear,
  }
}

export default createBalancesLifecyclePlugin
