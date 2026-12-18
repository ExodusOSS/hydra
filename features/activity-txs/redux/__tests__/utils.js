import { connectAssetsList } from '@exodus/assets'
import assetsBase from '@exodus/assets-base'
import assetsReduxDefinition from '@exodus/assets-feature/redux/index.js'
import availableAssetsRedux from '@exodus/available-assets/redux/index.js'
import { keyBy } from '@exodus/basic-utils'
import connectedOriginsReduxDefinition from '@exodus/connected-origins/redux/index.js'
import { UnitType } from '@exodus/currency'
import fiatReduxDefinition from '@exodus/fiat-ramp/redux/index.js'
import { WalletAccount } from '@exodus/models'
import nftsReduxDefinition from '@exodus/nfts/redux/index.js'
import ordersRedux from '@exodus/orders/redux'
import personalNotesRedux from '@exodus/personal-notes/redux/index.js'
import { setupRedux } from '@exodus/redux-dependency-injection'
import walletAccountsRedux from '@exodus/wallet-accounts/redux/index.js'
import { combineReducers, createStore } from 'redux'

import activityTxsReduxDefinition from '../index.js'

const USD = UnitType.create({ cents: 0, USD: 2 })

export const GEOLOCATION = {
  ip: '123.231',
  isAllowed: true,
  countryCode: 'AU',
  countryName: 'Australia',
  isProxy: false,
  regionCode: 'WA',
  regionName: 'Western Australia',
  timezoneName: 'GMT +08:00',
}

export const BUY_ORDER = {
  date: new Date('2023-07-11T15:10:42.226Z'),
  txId: 'buy-order-tx',
  orderId: 'buy-order',
  orderType: 'buy',
  toWalletAccount: 'exodus_0',
  fromWalletAccount: null,
  status: '',
  fromAddress: null,
  toAddress: 'toAddress',
  fromAsset: 'USD',
  toAsset: 'bitcoin',
  fromAmount: 42,
  toAmount: 42,
  provider: 'ramp',
  fiatValue: 22,
  providerRate: 32,
  exodusRate: 35,
}

export const SELL_ORDER = {
  date: new Date('2023-02-11T15:10:42.226Z'),
  orderId: 'sell-order',
  orderType: 'sell',
  txId: 'sell-order-tx',
  toWalletAccount: 'exodus_0',
  fromWalletAccount: null,
  status: '',
  fromAddress: null,
  toAddress: 'toAddress',
  fromAsset: 'bitcoin',
  toAsset: 'USD',
  fromAmount: 1,
  toAmount: USD.parse('30000 USD'),
  provider: 'ramp',
  fiatValue: 22,
  providerRate: 32,
  exodusRate: 35,
}

const assets = connectAssetsList(Object.values(assetsBase))
export const { bitcoin, ethereum, algorand, flare } = assets
const isRestoringSelectorDefinition = {
  id: 'application.selectors.isRestoring',
  factory: () => () => false,
}

export const WALLET_ACCOUNTS_STATE = {
  [WalletAccount.DEFAULT_NAME]: WalletAccount.DEFAULT,
  exodus_1: new WalletAccount({
    source: 'exodus',
    index: 1,
    enabled: true,
  }),
}

export function setup({ withPersonalNotes = true, withOrders = true } = {}) {
  const allDependencies = [
    activityTxsReduxDefinition,
    walletAccountsRedux(),
    assetsReduxDefinition,
    connectedOriginsReduxDefinition,
    availableAssetsRedux,
    isRestoringSelectorDefinition,
    nftsReduxDefinition,
    fiatReduxDefinition({}),
    {
      id: 'geolocation.selectors.data',
      factory: () => () => initialState.geolocation?.data ?? GEOLOCATION,
    },
  ]

  if (withPersonalNotes) {
    allDependencies.push(personalNotesRedux)
  }

  if (withOrders) {
    allDependencies.push(ordersRedux)
  }

  const enhancers = (createStore) => (reducers, initialState, enhancer) => {
    const reducer = combineReducers(reducers)
    return createStore(reducer, initialState, enhancer)
  }

  const redux = setupRedux({ dependencies: allDependencies })

  const { createHandleEvent, reducers, initialState } = redux

  const store = createStore(reducers, initialState, enhancers)

  const handleEvent = createHandleEvent(store)
  handleEvent('walletAccounts', WALLET_ACCOUNTS_STATE)
  handleEvent('multipleWalletAccountsEnabled', true)
  handleEvent('assets', {
    assets: keyBy([bitcoin, ethereum, flare, algorand], 'name'),
  })
  handleEvent('availableAssetNames', ['bitcoin', 'ethereum', 'algorand', 'flare'])

  return { ...redux, store, handleEvent, assets }
}
