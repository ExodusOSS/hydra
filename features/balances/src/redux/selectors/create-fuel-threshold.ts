import type { SelectorDefinition } from '@exodus/redux-dependency-injection'
import type { Selector, CreateAssetSelector } from '../types.js'
import type NumberUnit from '@exodus/currency'

import memoize from '../memoize.js'
import { createSelector } from 'reselect'
import { isNumberUnit } from '@exodus/currency'

const selectorFactory = (
  getFeeDataSelector: Selector<(name: string) => { fuelThreshold?: NumberUnit } | undefined>,
  createAssetSelector: CreateAssetSelector
) =>
  memoize((assetName: string) =>
    createSelector(getFeeDataSelector, createAssetSelector(assetName), (getFeeData, asset) => {
      if (!asset) {
        // not all assets are supported by Exodus.
        return null
      }

      const feeData = getFeeData(asset.baseAsset.name)
      return isNumberUnit(feeData?.fuelThreshold)
        ? feeData.fuelThreshold
        : asset.feeAsset.currency.ZERO
    })
  )

const createFuelThresholdSelectorDefinition = {
  id: 'createFuelThreshold',
  selectorFactory,
  dependencies: [
    { module: 'feeData', selector: 'getData' },
    { module: 'assets', selector: 'createAssetSelector' },
  ],
} as const satisfies SelectorDefinition

export default createFuelThresholdSelectorDefinition
