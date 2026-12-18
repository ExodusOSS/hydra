import { UnitType } from '@exodus/currency'

import createBalancesAtom from '../atoms/balances.js'
import balances from '../index.js'

describe('balances', () => {
  it('loads the imported report into the balances atom', async () => {
    const currency = UnitType.create({ satoshis: 0, BTC: 8 })
    const importReport = { exodus_0: { bitcoin: { balance: currency.BTC(1) } } }
    const { definition, config } = balances({ importReport }).definitions[0]
    const balancesAtom = createBalancesAtom()
    const module = definition.factory({ config, balancesAtom })

    await module.load()

    await expect(balancesAtom.get()).resolves.toEqual({ balances: importReport })
  })

  it('should not throw when receiving valid config', () => {
    expect(() => balances({ balanceFields: ['balance'] })).not.toThrow()
  })

  it('should not throw if config is missing "balanceFields"', () => {
    expect(() => balances({})).not.toThrow()
  })

  it('should throw if "balanceFields" contains non-string values', () => {
    expect(() => balances({ balanceFields: [2, 'balance'] })).toThrow(
      /Expected property "balanceFields.0" of type String, got Number 2/
    )
  })
})
