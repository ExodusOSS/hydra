import { combine, compute, createInMemoryAtom, createStorageAtomFactory } from '@exodus/atoms'
import { mapValues } from '@exodus/basic-utils'
import { createFeatureControl } from '@exodus/feature-control'

import { convertConfigToFeatureControlFormat } from '../shared/format-config.js'

// oxlint-disable-next-line @exodus/oxlint-plugin-hydra/export-default-named
export default {
  id: 'featureFlagAtoms',
  type: 'atom-collection',
  dependencies: ['storage', 'config'],
  factory: ({ storage, config }) => {
    const normalizedConfig = convertConfigToFeatureControlFormat(config.features)
    const createStorageAtom = createStorageAtomFactory({ storage })

    return mapValues(
      normalizedConfig,
      ({ localDefaults, persisted, remoteConfig, featureFlagPlugin }, key) => {
        const featureControl = createFeatureControl(localDefaults)
        const waitForRemote =
          remoteConfig?.path &&
          remoteConfig.supportedOverrides.enabledOverride &&
          !featureFlagPlugin
        const defaultValue = { isOn: featureControl.getIsOn() }

        const atom = persisted
          ? createStorageAtom({ key, defaultValue, isSoleWriter: true })
          : createInMemoryAtom({ defaultValue })

        if (!waitForRemote || (!persisted && !defaultValue.isOn)) return atom

        // Mask both the local default and any saved value until the first evaluation.
        const pending = { isOn: false }
        const ready = createInMemoryAtom({ defaultValue: false })
        return {
          ...compute({
            atom: combine({ value: atom, ready }),
            selector: ({ value, ready }) => (ready ? value : pending),
          }),
          reset: atom.reset,
          set: async (value) => {
            await atom.set(value)
            if (value !== undefined) await ready.set(true)
          },
        }
      }
    )
  },
  public: true,
}
