import createInMemoryStorage from '@exodus/storage-memory'

import { featureFlagAtomsDefinition, featureFlagsAtomDefinition } from '../../atoms/index.js'
import featureFlagsReportDefinition from '../index.js'

describe('featureFlagsReport', () => {
  let featureFlagAtoms
  let report

  beforeEach(() => {
    featureFlagAtoms = featureFlagAtomsDefinition.factory({
      storage: createInMemoryStorage(),
      config: {
        features: {
          zebraMode: { localDefaults: { available: true, enabled: true } },
          alphaMode: { localDefaults: { available: true, enabled: false } },
          dogeMode: { localDefaults: { available: false, enabled: false } },
        },
      },
    })
    const featureFlagsAtom = featureFlagsAtomDefinition.factory({ featureFlagAtoms })
    report = featureFlagsReportDefinition.factory({ featureFlagsAtom })
  })

  const exportReport = async () => report.getSchema().parse(await report.export())

  it('should report the sorted names of features that are on', async () => {
    expect(await exportReport()).toEqual(['zebraMode'])

    await featureFlagAtoms.alphaMode.set({ isOn: true })

    expect(await exportReport()).toEqual(['alphaMode', 'zebraMode'])
  })
})
