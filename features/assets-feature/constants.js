export const multiAddressModeDefaultConfig = {
  defaults: Object.create(null),
}

export const disabledPurposesDefaultConfig = {
  defaults: Object.create(null),
}

export const assetsModuleDefaultConfig = {
  useDynamicCombinedAssets: true,
  dynamicCombinedAssetOverrides: Object.create(null),
}

export const defaultConfig = {
  multiAddressMode: multiAddressModeDefaultConfig,
  disabledPurposes: disabledPurposesDefaultConfig,
  assetsModule: assetsModuleDefaultConfig,
}
