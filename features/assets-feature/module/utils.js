import { CT_STATUS as STATUS } from '@exodus/assets'
import { pick } from '@exodus/basic-utils'
// eslint-disable-next-line no-restricted-imports -- TODO: Fix this the next time the file is edited.
import lodash from 'lodash'
import assert from 'minimalistic-assert'

const { get } = lodash

const BLACKLISTED_ERRORS = [/Cannot destructure property 'owner'/u]
const MIN_INDEXED_LOOKUPS = 12

const normalizeAssetId = (assetId, baseAssetName) => {
  assert(assetId, 'getAssetFromAssetId(): assetId is required')
  assert(baseAssetName, 'getAssetFromAssetId(): baseAssetName is required')
  // ignore letter-case for assets that support checksummed addresses
  return assetId.toLowerCase()
}

export const getAssetFromAssetId = (assets, assetId, baseAssetName) => {
  const normalizedAssetId = normalizeAssetId(assetId, baseAssetName)
  return Object.values(assets).find(
    (asset) =>
      normalizedAssetId === asset.assetId?.toLowerCase() && baseAssetName === asset.baseAsset.name
  )
}

export const createAssetIdLookup = (assets, lookupCount) => {
  if (lookupCount < MIN_INDEXED_LOOKUPS) {
    return (assetId, baseAssetName) => getAssetFromAssetId(assets, assetId, baseAssetName)
  }

  const assetsByNetwork = new Map()
  for (const asset of Object.values(assets)) {
    const assetId = asset.assetId?.toLowerCase()
    if (!assetId) continue
    const network = asset.baseAsset.name
    let byId = assetsByNetwork.get(network)
    if (!byId) {
      byId = new Map()
      assetsByNetwork.set(network, byId)
    }

    if (!byId.has(assetId)) byId.set(assetId, asset)
  }

  return (assetId, baseAssetName) => {
    const normalizedAssetId = normalizeAssetId(assetId, baseAssetName)
    return assetsByNetwork.get(baseAssetName)?.get(normalizedAssetId)
  }
}

export const isDisabledCustomToken = (asset) =>
  asset.isCustomToken && asset.lifecycleStatus === STATUS.DISABLED

export async function getFetchErrorMessage(error) {
  const defaultExtraMessage = [
    error.message || 'Unknown',
    error.response?.status,
    error.response?.statusText,
  ]
    .filter(Boolean)
    .join(' - ')

  try {
    // Note. I'm not returning responseBody directly because it could be a large error (html) response when the server is down.
    const responseBody = await error.response?.text?.()

    if (!responseBody) return defaultExtraMessage

    const message = get(JSON.parse(responseBody), 'message')
    const isBlacklisted = BLACKLISTED_ERRORS.some((v) => v.test(message))

    if (isBlacklisted) return 'Could not fetch token'

    return message || defaultExtraMessage
  } catch {
    return defaultExtraMessage
  }
}

const FILTERED_FIELDS = [
  'assetId',
  'baseAssetName',
  'displayName',
  'displayTicker',
  'gradientColors',
  'icon', // there is no icon field in built in assets, but there may be for custom tokens (TODO?)
  'isBuiltIn',
  'isCustomToken',
  'lifecycleStatus',
  'name',
  'primaryColor',
  'properName',
  'properTicker',
  'tags',
  'ticker',
]

export const filterBuiltInProps = (asset) => ({
  ...pick(asset, FILTERED_FIELDS),
  assetName: asset.name,
})
