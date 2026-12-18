import { OrderSet, Tx } from '@exodus/models'

import { setup } from '../utils.js'

describe('createMultiActivity', () => {
  test('should return empty array of activities in wallet', () => {
    const { store, selectors } = setup()
    const createSelector = selectors.activityTxs.createMultiActivity({
      createAssetSourceActivitySelector: selectors.activityTxs.createAssetSourceBaseActivity,
    })

    const selector = createSelector({
      assetNames: ['ethereum'],
      walletAccounts: ['exodus_0'],
      foo: 'bar',
    })

    expect(selector(store.getState())).toEqual([])
  })

  test('should map activities, de-dup orders and sort by date', () => {
    const { store, selectors, handleEvent, assets } = setup()

    const BTC_ETH_ORDER = {
      orderId: 'btc-eth-order',
      fromAsset: 'bitcoin',
      toAsset: 'ethereum',
      txIds: [{ txId: 'received-tx' }, { txId: 'sent-tx' }],
      date: '2019-07-22T13:54:28.000Z',
      fromWalletAccount: 'exodus_0',
      toWalletAccount: 'exodus_0',
      toAmount: assets.ethereum.currency.defaultUnit(1),
    }

    const txLogFixtures = {
      exodus_0: {
        ethereum: [
          Tx.fromJSON({
            txId: 'received-tx',
            error: null,
            date: '2019-07-22T13:54:28.000Z',
            confirmations: 1,
            meta: {},
            token: null,
            dropped: false,
            coinAmount: '1 ETH',
            coinName: 'ethereum',
            feeCoinName: 'ethereum',
            feeAmount: '0.000189 ETH',
            currencies: { ethereum: assets.ethereum.currency },
          }),
        ],
        bitcoin: [
          Tx.fromJSON({
            txId: 'sent-tx',
            error: null,
            date: '2019-07-22T13:54:28.000Z',
            confirmations: 1,
            meta: {},
            token: null,
            dropped: false,
            coinAmount: '-1 BTC',
            coinName: 'bitcoin',
            feeCoinName: 'bitcoin',
            feeAmount: '0.000189 BTC',
            currencies: { bitcoin: assets.bitcoin.currency },
          }),
        ],
      },
      exodus_1: {
        ethereum: [
          Tx.fromJSON({
            txId: 'received-tx-2',
            error: null,
            date: '2020-07-22T13:54:28.000Z',
            confirmations: 1,
            meta: {},
            token: null,
            dropped: false,
            coinAmount: '1 ETH',
            coinName: 'ethereum',
            feeCoinName: 'ethereum',
            feeAmount: '0.000189 ETH',
            currencies: { ethereum: assets.ethereum.currency },
          }),
        ],
        bitcoin: [
          Tx.fromJSON({
            txId: 'sent-tx-2',
            error: null,
            date: '2020-07-22T13:54:28.000Z',
            confirmations: 1,
            meta: {},
            token: null,
            dropped: false,
            coinAmount: '-1 BTC',
            coinName: 'bitcoin',
            feeCoinName: 'bitcoin',
            feeAmount: '0.000189 BTC',
            currencies: { bitcoin: assets.bitcoin.currency },
          }),
        ],
      },
    }

    handleEvent('activityTxs', txLogFixtures)
    handleEvent('orders', OrderSet.fromArray([BTC_ETH_ORDER]))

    const createSelector = selectors.activityTxs.createMultiActivity({
      createAssetSourceActivitySelector: selectors.activityTxs.createAssetSourceBaseActivity,
    })

    const selector = createSelector({
      assetNames: ['ethereum', 'bitcoin'],
      walletAccounts: ['exodus_0', 'exodus_1'],
    })

    const result = selector(store.getState())

    expect(result).toMatchSnapshot()
    expect(result.map((i) => i.id)).toEqual([
      'ethereum.received-tx-2',
      'bitcoin.sent-tx-2',
      'swap.ethereum.btc-eth-order',
    ])
    expect(result.map((i) => i.date.toISOString())).toEqual([
      '2020-07-22T13:54:28.000Z',
      '2020-07-22T13:54:28.000Z',
      '2019-07-22T13:54:28.000Z',
    ])
  })

  test('should map activities and dedup items with same id', () => {
    const { store, selectors, handleEvent, assets } = setup()

    // Simulate transfer from exodus_1 to exodus_0
    const txLogFixtures = {
      exodus_0: {
        ethereum: [
          Tx.fromJSON({
            txId: 'some-tx-id',
            error: null,
            date: '2019-07-22T13:54:28.000Z',
            confirmations: 1,
            meta: {},
            token: null,
            dropped: false,
            coinAmount: '1 ETH',
            coinName: 'ethereum',
            feeCoinName: 'ethereum',
            feeAmount: '0.000189 ETH',
            currencies: { ethereum: assets.ethereum.currency },
          }),
        ],
      },
      exodus_1: {
        ethereum: [
          Tx.fromJSON({
            txId: 'some-tx-id',
            error: null,
            date: '2019-07-22T13:54:28.000Z',
            confirmations: 1,
            meta: {},
            token: null,
            dropped: false,
            coinAmount: '-1 ETH',
            coinName: 'ethereum',
            feeCoinName: 'ethereum',
            feeAmount: '0.000189 ETH',
            currencies: { ethereum: assets.ethereum.currency },
          }),
        ],
      },
    }

    handleEvent('activityTxs', txLogFixtures)

    const createSelector = selectors.activityTxs.createMultiActivity({
      createAssetSourceActivitySelector: selectors.activityTxs.createAssetSourceBaseActivity,
    })

    const selector = createSelector({
      assetNames: ['ethereum'],
      walletAccounts: ['exodus_0', 'exodus_1'],
    })

    const result = selector(store.getState())

    expect(result.map((i) => i.id)).toEqual(['ethereum.some-tx-id'])
  })

  test.each([
    [true, ['shared-row']],
    [false, ['shared-row', 'opposite-leg']],
  ])('resolves overlapping row and order IDs with dedupExchange=%s', (dedupExchange, ids) => {
    const { store, selectors } = setup()
    const date = new Date('2021-01-01T00:00:00.000Z')
    const order = { orderId: 'shared-order' }
    const rows = {
      ethereum: [
        { id: 'shared-row', date },
        { id: 'shared-row', date, order },
      ],
      bitcoin: [{ id: 'opposite-leg', date, order }],
    }
    const createSelector = selectors.activityTxs.createMultiActivity({
      createAssetSourceActivitySelector:
        ({ assetName }) =>
        () =>
          rows[assetName],
      dedupExchange,
    })
    const selector = createSelector({
      assetNames: ['ethereum', 'bitcoin'],
      walletAccounts: ['exodus_0'],
    })

    expect(selector(store.getState()).map(({ id }) => id)).toEqual(ids)
  })

  test('should keep input order for tied dates and put invalid dates last', () => {
    const { store, selectors } = setup()
    const sharedDate = new Date('2021-01-01T00:00:00.000Z')
    const item = (id, date) => ({ id, date: date instanceof Date ? date : new Date(date) })
    const activityByAsset = {
      ethereum: [
        item('eth-1', '2021-01-01T00:00:00.000Z'),
        item('eth-2', sharedDate),
        item('eth-3', '2022-01-01T00:00:00.000Z'),
        item('eth-4', '2020-01-01T00:00:00.000Z'),
        item('eth-5', 'invalid'),
      ],
      bitcoin: [
        item('btc-1', sharedDate),
        item('btc-2', '2022-01-01T00:00:00.000Z'),
        item('btc-3', '2021-01-01T00:00:00.000Z'),
        item('btc-4', '2019-01-01T00:00:00.000Z'),
        item('btc-5', '2022-01-01T00:00:00.000Z'),
      ],
    }

    const createSelector = selectors.activityTxs.createMultiActivity({
      createAssetSourceActivitySelector:
        ({ assetName }) =>
        () =>
          activityByAsset[assetName],
    })

    const selector = createSelector({
      assetNames: ['ethereum', 'bitcoin'],
      walletAccounts: ['exodus_0'],
    })

    expect(selector(store.getState()).map((i) => i.id)).toEqual([
      'eth-3',
      'btc-2',
      'btc-5',
      'eth-1',
      'eth-2',
      'btc-1',
      'btc-3',
      'eth-4',
      'btc-4',
      'eth-5',
    ])
  })

  test('should evict least recently used selector when cache exceeds 24 keys', () => {
    const { selectors } = setup()
    const createSelector = selectors.activityTxs.createMultiActivity({
      createAssetSourceActivitySelector: selectors.activityTxs.createAssetSourceBaseActivity,
    })

    const created = []
    for (let i = 0; i < 24; i++) {
      created.push(
        createSelector({
          assetNames: ['ethereum'],
          walletAccounts: ['exodus_0'],
          limit: i,
        })
      )
    }

    expect(
      createSelector({
        assetNames: ['ethereum'],
        walletAccounts: ['exodus_0'],
        limit: 0,
      })
    ).toBe(created[0])

    createSelector({
      assetNames: ['ethereum'],
      walletAccounts: ['exodus_0'],
      limit: 24,
    })

    expect(
      createSelector({
        assetNames: ['ethereum'],
        walletAccounts: ['exodus_0'],
        limit: 0,
      })
    ).toBe(created[0])

    expect(
      createSelector({
        assetNames: ['ethereum'],
        walletAccounts: ['exodus_0'],
        limit: 1,
      })
    ).not.toBe(created[1])
  })
})
