import type { InitialState } from './types.js'
import helper from './multi-account-helper.js'

const initialState: InitialState = {
  hasBalance: false,
  ...helper.createInitialState(),
  // allow: the helper types wallet accounts as a string index; balances exposes only the default account so generated selector keys stay exact
} as InitialState

export default initialState
