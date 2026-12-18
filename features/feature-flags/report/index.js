import { memoize } from '@exodus/basic-utils'
import { z } from '@exodus/zod'

const createFeatureFlagsReport = ({ featureFlagsAtom }) => ({
  namespace: 'featureFlags',
  export: async () => {
    const featureFlags = await featureFlagsAtom.get()
    return Object.keys(featureFlags)
      .filter((name) => featureFlags[name].isOn)
      .sort()
  },
  getSchema: memoize(() => z.array(z.string())),
})

const featureFlagsReportDefinition = {
  id: 'featureFlagsReport',
  type: 'report',
  factory: createFeatureFlagsReport,
  dependencies: ['featureFlagsAtom'],
  public: true,
}

export default featureFlagsReportDefinition
