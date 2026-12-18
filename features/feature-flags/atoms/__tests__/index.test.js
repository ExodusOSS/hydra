import { createInMemoryAtom } from '@exodus/atoms'
import { mapValuesAsync } from '@exodus/basic-utils'
import createIOC from '@exodus/dependency-injection'
import createInMemoryStorage from '@exodus/storage-memory'
import pDefer from 'p-defer'

import {
  featureFlagAtomsDefinition,
  featureFlagsAtomDefinition,
  remoteConfigFeatureFlagAtomsDefinition,
} from '../../atoms/index.js'
import featureFlagsDefinition from '../../module/index.js'
import createRemoteConfigWithData from '../../shared/__tests__/dummy-remote-config.js'

jest.useFakeTimers()

const setup = ({ features, remoteConfigValue }) => {
  const logger = console
  const ioc = createIOC({ logger })
  ioc.registerMultiple([
    {
      id: 'remoteConfigAtom',
      factory: () => createInMemoryAtom({ defaultValue: {} }),
      public: true,
    },
    {
      id: 'remoteConfig',
      factory: ({ remoteConfigAtom }) =>
        createRemoteConfigWithData({ data: remoteConfigValue, remoteConfigAtom }),
      dependencies: ['remoteConfigAtom'],
      public: true,
    },
    {
      id: 'config',
      factory: () => ({ features }),
      public: true,
    },
    {
      id: 'storage',
      factory: createInMemoryStorage,
      public: true,
    },
    remoteConfigFeatureFlagAtomsDefinition,
    featureFlagsAtomDefinition,
    featureFlagAtomsDefinition,
  ])

  ioc.resolve()
  return ioc.getAll()
}

describe('remoteConfigFeatureFlagsAtom', () => {
  it('should prune non-remote-configurable features', () => {
    const { remoteConfigFeatureFlagAtoms } = setup({
      features: {
        btcMode: {
          localDefaults: {
            available: true,
            enabled: true,
          },
        },
        dogeMode: {
          localDefaults: {
            available: true,
            enabled: true,
          },
          remoteConfig: {
            path: 'dapps.dogeMode',
            supportedOverrides: {},
          },
        },
      },
    })

    expect(Object.keys(remoteConfigFeatureFlagAtoms)).toEqual(['dogeMode'])
  })

  it.each([
    {
      detail: 'object format',
      remoteValue: {
        enabled: true,
      },
      result: {
        enabled: true,
      },
    },
    {
      detail: 'boolean format',
      remoteValue: true,
      result: {
        enabled: true,
      },
    },
  ])(
    'should return the value at the path for each atom: $detail',
    async ({ remoteValue, result }) => {
      const { remoteConfig, remoteConfigAtom, remoteConfigFeatureFlagAtoms } = setup({
        features: {
          dogeMode: {
            localDefaults: {
              available: true,
              enabled: true,
            },
            remoteConfig: {
              path: 'dapps.dogeMode',
              supportedOverrides: {},
            },
          },
        },
        remoteConfigValue: {
          dapps: {
            dogeMode: remoteValue,
          },
        },
      })

      const initialized = pDefer()
      remoteConfigAtom.observe(({ config }) => config && initialized.resolve())

      remoteConfig.load()
      await initialized.promise

      expect(await remoteConfigFeatureFlagAtoms.dogeMode.get()).toEqual(result)

      remoteConfig.stop()
      jest.runAllTimers()
    }
  )
})

describe('featureFlagAtoms', () => {
  it('has an atom per feature in featureFlagsAtoms', () => {
    const { featureFlagAtoms } = setup({
      features: {
        btcMode: {
          localDefaults: {
            available: true,
            enabled: true,
          },
        },
        dogeMode: {
          localDefaults: {
            available: true,
            enabled: true,
          },
          remoteConfig: {
            path: 'dapps.dogeMode',
            supportedOverrides: {},
          },
        },
      },
    })

    expect(Object.keys(featureFlagAtoms).sort()).toEqual(['btcMode', 'dogeMode'])
  })

  it('defaults featureFlagsAtoms to the local value', async () => {
    const { featureFlagAtoms } = setup({
      features: {
        btcMode: {
          localDefaults: {
            available: true,
            enabled: true,
          },
        },
        dogeMode: {
          localDefaults: {
            available: true,
            enabled: false,
          },
          remoteConfig: {
            path: 'dapps.dogeMode',
            supportedOverrides: {},
          },
        },
      },
    })

    expect(await mapValuesAsync(featureFlagAtoms, (atom) => atom.get())).toEqual({
      btcMode: { isOn: true },
      dogeMode: { isOn: false },
    })
  })
})

describe('featureFlagsAtom', () => {
  it('defaults to the local value', async () => {
    const { featureFlagsAtom } = setup({
      features: {
        btcMode: {
          localDefaults: {
            available: true,
            enabled: true,
          },
        },
        dogeMode: {
          localDefaults: {
            available: true,
            enabled: false,
          },
          remoteConfig: {
            path: 'dapps.dogeMode',
            supportedOverrides: {},
          },
        },
      },
    })

    expect(await featureFlagsAtom.get()).toEqual({
      btcMode: { isOn: true },
      dogeMode: { isOn: false },
    })
  })
})

describe('startup with an enabled override', () => {
  it.each([
    ['disabled', false, false, false],
    ['disabled after a cached enable', false, false, true],
    ['enabled', true, true, false],
    ['missing', undefined, true, true],
    ['offline with cached config', null, false, true],
    ['offline without cache', null, true, false],
  ])('%s', async (_, remoteValue, expected, persisted) => {
    const localDefaults = { available: true, enabled: true }
    const features = {
      local: { localDefaults },
      markets: {
        localDefaults,
        persisted,
        remoteConfig: {
          path: 'markets',
          supportedOverrides: { enabled: true, geolocation: true, shutdownSemver: true },
        },
      },
    }
    const deps = setup({ features, remoteConfigValue: { markets: remoteValue } })
    const { storage, remoteConfig, remoteConfigAtom, featureFlagsAtom } = deps
    if (persisted) await storage.set('markets', { isOn: true })
    if (persisted) await remoteConfigAtom.set({ config: { markets: remoteValue !== null } })
    const flags = featureFlagsDefinition.factory({
      ...deps,
      geolocationAtom: createInMemoryAtom({ defaultValue: { countryCode: 'FR' } }),
      getBuildMetadata: async () => ({ version: '1.0.0' }),
    })
    const seen = []
    const unsubscribe = featureFlagsAtom.observe(({ markets }) => seen.push(markets.isOn))
    await flags.load()
    await jest.advanceTimersByTimeAsync(1)
    expect(await flags.isEnabled('local')).toBe(true)
    expect(await flags.isEnabled('markets')).toBe(false)
    expect(seen).toEqual([false])

    if (remoteValue === null) {
      await jest.advanceTimersByTimeAsync(5000)
    } else {
      await remoteConfig.update()
      await jest.advanceTimersByTimeAsync(1)
    }
    expect(await flags.isEnabled('markets')).toBe(expected)
    expect(seen.at(-1)).toBe(expected)
    if (!expected) expect(seen).not.toContain(true)

    await remoteConfigAtom.set({ config: { markets: !expected } })
    await jest.advanceTimersByTimeAsync(1)
    expect(await flags.isEnabled('markets')).toBe(!expected)
    unsubscribe()
    flags.stop()
    remoteConfig.stop()
  })
})
