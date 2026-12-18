import { combine, compute, dedupe } from '@exodus/atoms'
import { createSelector, defaultMemoize } from 'reselect'

const isShallowEqual = (previous, next) => {
  const keys = Object.keys(next)
  return (
    keys.length === Object.keys(previous).length && keys.every((key) => previous[key] === next[key])
  )
}

const selectEnabledAssets = (disabled, availableSet) => {
  return Object.fromEntries(
    Object.keys(disabled)
      .filter((assetName) => disabled[assetName] === false && availableSet.has(assetName))
      .map((assetName) => [assetName, true])
  )
}

const createEnabledAssetsAtom = ({ enabledAndDisabledAssetsAtom, availableAssetNamesAtom }) => {
  let previous
  const getAvailableSet = defaultMemoize((names) => new Set(names))

  const selector = createSelector(
    ({ enabledAndDisabled }) => enabledAndDisabled.disabled,
    ({ availableAssetNames }) => getAvailableSet(availableAssetNames),
    (disabled, availableSet) => {
      const next = selectEnabledAssets(disabled, availableSet)
      if (!previous || !isShallowEqual(previous, next)) previous = next
      return previous
    }
  )

  const combined = combine({
    enabledAndDisabled: enabledAndDisabledAssetsAtom,
    availableAssetNames: availableAssetNamesAtom,
  })

  return dedupe(compute({ atom: combined, selector }))
}

export default createEnabledAssetsAtom
