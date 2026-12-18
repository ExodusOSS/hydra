import { mapValues, pickBy } from '@exodus/basic-utils'
import { blockUntil, compute } from '@exodus/atoms'
import { createRemoteConfigAtomFactory } from '@exodus/remote-config-atoms'
import normalizeRemoteConfigValue from './utils/normalize-remote-config-value.js'

const remoteConfigFeatureFlagAtomsDefinition = {
  id: 'remoteConfigFeatureFlagAtoms',
  type: 'atom-collection',
  dependencies: ['config', 'remoteConfig'],
  factory: ({ config, remoteConfig }) => {
    const createRemoteConfigAtom = createRemoteConfigAtomFactory({ remoteConfig })
    const remoteConfigurableFeatures = pickBy(
      config.features,
      ({ remoteConfig, featureFlagPlugin }) => remoteConfig?.path && !featureFlagPlugin
    )

    // Older remote-config implementations only expose the cached atom.
    const unblock = async () => remoteConfig.whenReady?.()

    return mapValues(remoteConfigurableFeatures, ({ remoteConfig }) => {
      const atom = createRemoteConfigAtom({ path: remoteConfig.path })
      return compute({
        atom: remoteConfig.supportedOverrides.enabled ? blockUntil({ atom, unblock }) : atom,
        selector: normalizeRemoteConfigValue,
      })
    })
  },
  public: true,
}

export default remoteConfigFeatureFlagAtomsDefinition
