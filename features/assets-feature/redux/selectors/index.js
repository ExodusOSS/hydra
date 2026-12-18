import { keyBy, memoize, pickBy } from '@exodus/basic-utils'

const allAssetsSelectorDefinition = {
  id: 'all',
  resultFunction: (data) =>
    pickBy(data, (asset) => !asset.isCombined || asset.combinedAssetNames.length > 0),
  dependencies: [{ selector: 'data' }],
}

const allByTickerSelectorDefinition = {
  id: 'allByTicker',
  resultFunction: (assets) => keyBy(Object.values(assets), (asset) => asset.ticker),
  dependencies: [{ selector: 'all' }],
}

const createAssetSelectorDefinition = {
  id: 'createAssetSelector',
  selectorFactory: (dataSelector) =>
    memoize((assetName) => (state) => dataSelector(state)[assetName]),
  dependencies: [{ selector: 'all' }],
}

const createBaseAssetSelectorDefinition = {
  id: 'createBaseAssetSelector',
  selectorFactory: (dataSelector) =>
    memoize((assetName) => (state) => dataSelector(state)[assetName].baseAsset),
  dependencies: [{ selector: 'all' }],
}

const createFeeAssetSelectorDefinition = {
  id: 'createFeeAssetSelector',
  selectorFactory: (dataSelector) =>
    memoize((assetName) => (state) => dataSelector(state)[assetName].feeAsset),
  dependencies: [{ selector: 'all' }],
}

const getAssetSelectorDefinition = {
  id: 'getAsset',
  resultFunction: (assets) => (assetName) => assets[assetName],
  dependencies: [{ selector: 'all' }],
}

const getAssetFromTickerSelectorDefinition = {
  id: 'getAssetFromTicker',
  resultFunction: (assets) => (ticker) => assets[ticker],
  dependencies: [{ selector: 'allByTicker' }],
}

const createMultiAddressModeSelectorDefinition = {
  id: 'createMultiAddressMode',
  selectorFactory: (multiAddressModeDataSelector) =>
    memoize((assetName) => (state) => Boolean(multiAddressModeDataSelector(state)[assetName])),
  dependencies: [{ selector: 'multiAddressMode' }],
}

const createLegacyAddressModeSelectorDefinition = {
  id: 'createLegacyAddressMode',
  selectorFactory: (legacyAddressModeDataSelector) =>
    memoize((assetName) => (state) => legacyAddressModeDataSelector(state)[assetName] || false),
  dependencies: [{ selector: 'legacyAddressMode' }],
}

const createTaprootAddressModeSelectorDefinition = {
  id: 'createTaprootAddressMode',
  selectorFactory: (taprootAddressModeDataSelector) =>
    memoize((assetName) => (state) => taprootAddressModeDataSelector(state)[assetName] || false),
  dependencies: [{ selector: 'taprootAddressMode' }],
}

const createDisabledPurposesSelectorDefinition = {
  id: 'createDisabledPurposes',
  selectorFactory: (disabledPurposesDataSelector) => {
    const disabledPurposesDefaultValue = []
    return memoize(
      (assetName) => (state) =>
        disabledPurposesDataSelector(state)[assetName] || disabledPurposesDefaultValue
    )
  },
  dependencies: [{ selector: 'disabledPurposes' }],
}

const assetSelectors = [
  allAssetsSelectorDefinition,
  allByTickerSelectorDefinition,
  createAssetSelectorDefinition,
  createBaseAssetSelectorDefinition,
  createFeeAssetSelectorDefinition,
  getAssetSelectorDefinition,
  getAssetFromTickerSelectorDefinition,
  createMultiAddressModeSelectorDefinition,
  createDisabledPurposesSelectorDefinition,
  createLegacyAddressModeSelectorDefinition,
  createTaprootAddressModeSelectorDefinition,
]

export default assetSelectors
