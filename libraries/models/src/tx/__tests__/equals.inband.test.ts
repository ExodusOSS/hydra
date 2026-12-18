import test from '../../__tests__/_test.js'
import assets from '../../__tests__/assets.js'
import Address from '../../address/index.js'
import Tx from '../index.js'
import { normalizeTxJSON } from '../utils.js'
import { tx as _tx1, tx2 as _tx2 } from './fixtures/index.js'

const tx1 = normalizeTxJSON({ json: _tx1, asset: assets[_tx1.coinName] })
const tx2 = normalizeTxJSON({ json: _tx2, asset: assets[_tx1.coinName] })

test('equals() should work', (t) => {
  const a1 = Tx.fromJSON(tx1)
  const a2 = Tx.fromJSON(tx1)
  const b = Tx.fromJSON(tx2)

  t.equals(a1.equals(a2), true, 'equals() returns true for equal txs')
  t.equals(b.equals(a1), false, 'equals() returns false for non-equal txs')

  const variants = [
    { confirmations: (a1.confirmations ?? 0) + 1 },
    { dropped: !a1.dropped, confirmations: 0 },
    { selfSend: !a1.selfSend },
    { to: 'different-address' },
    { error: 'failed' },
    { date: new Date(a1.date.getTime() + 1000) },
    { coinAmount: '99 BTC', coinName: 'bitcoin' },
    { feeAmount: '0.5 BTC', feeCoinName: 'bitcoin' },
    { from: ['addr1'] },
    { tokens: ['tetherusd'] },
    { addresses: [Address.create('addr1', { path: 'm/0/0' })] },
    { meta: { note: 'changed' } },
    { data: { custom: true } },
  ]

  for (const patch of variants) {
    const mutated = Tx.fromJSON({ ...tx1, ...patch })
    t.equals(
      a1.equals(mutated),
      false,
      `equals() detects change in ${Object.keys(patch).join(',')}`
    )
  }

  t.end()
})
