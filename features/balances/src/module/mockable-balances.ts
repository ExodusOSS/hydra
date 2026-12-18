import type { Definition } from '@exodus/dependency-types'
import type { BalancesModule } from './types.js'
import type { BalancesAtom, BalancesByAssetSource } from '../types.js'
class Balances {
  #balancesAtom
  #configBalances

  constructor({ config, balancesAtom }: Options) {
    this.#balancesAtom = balancesAtom
    this.#configBalances = config.importReport
  }

  load = async () => {
    void this.#balancesAtom.set({ balances: this.#configBalances })
  }

  stop = () => {}
}

const createBalances = (opts: Options): BalancesModule => new Balances(opts)

const mockableBalancesDefinition = {
  id: 'balances',
  type: 'module',
  factory: createBalances,
  dependencies: ['config', 'balancesAtom'],
  public: true,
} as const satisfies Definition

type Options = {
  config: { importReport: BalancesByAssetSource }
  balancesAtom: BalancesAtom
}

export default mockableBalancesDefinition
