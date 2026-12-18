import type { Atom } from '@exodus/atoms'
import { createInMemoryAtom } from '@exodus/atoms'
import { SynchronizedTime } from '@exodus/basic-utils'
import errorTracking, { type ErrorsAtom, type ErrorTrackingModule } from '@exodus/error-tracking'
import type { Logger } from '@exodus/logger'
import lodash from 'lodash'
import ms from 'ms'

import type { Fetch, Freeze, RemoteConfigData } from '../types/index.js'
import generateRemoteConfigUrl from './generate-remote-config-url.js'
import type { RemoteConfig } from './index.js'
import remoteConfigDefinition from './index.js'

const { isEmpty, isEqual } = lodash

const errorTrackingDefinitions = errorTracking().definitions
const createErrorTracking = errorTrackingDefinitions.find(
  (definition) => definition.definition.id === 'errorTracking'
)?.definition.factory
const createErrorAtom = errorTrackingDefinitions.find(
  (definition) => definition.definition.id === 'errorsAtom'
)?.definition.factory
const createRemoteConfig = remoteConfigDefinition.factory

const getBuildMetadata = () =>
  Promise.resolve({
    appId: 'exodus-test',
    build: 'genesis',
    dev: true,
    deviceModel: 'MacBook',
    osName: 'Mac OS',
    platformName: 'desktop',
    version: '24.0.0.',
  })

describe('createRemoteConfig', () => {
  let errorTracking: ErrorTrackingModule
  let errorsAtom: ErrorsAtom
  let freeze: Freeze
  let logger: Logger
  let fetch: Fetch
  let remoteConfig: RemoteConfig

  const remoteConfigUrl = 'none'

  let config: Record<string, any>

  let remoteConfigAtom: Atom<RemoteConfigData>

  beforeEach(() => {
    errorsAtom = (createErrorAtom as any)()
    errorTracking = (createErrorTracking as any)({
      errorsAtom,
      config: { maxErrorsCount: 10 },
      logger: console,
    })
    freeze = jest.fn((val) => val)
    logger = { debug: jest.fn(), error: jest.fn() } as never as Logger
    fetch = jest.fn()
    config = {}
    remoteConfigAtom = createInMemoryAtom<RemoteConfigData>({ defaultValue: {} })
    ;(fetch as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        ok: true,
        headers: {
          get: () => new Date().toUTCString(),
        },
        json: () => ({
          data: config,
        }),
      })
    )
  })

  afterEach(() => {
    remoteConfig.stop()
  })

  const key = 'infrastructure.feeDelegationService'

  const expectedValue = { servers: ['https://nf.a.exodus.io'] }

  describe('startup readiness', () => {
    beforeEach(() => {
      jest.useFakeTimers()
      remoteConfig = createRemoteConfig({
        errorTracking,
        freeze,
        logger,
        fetch,
        config: { remoteConfigUrl },
        getBuildMetadata,
        remoteConfigAtom,
      })
    })

    afterEach(() => jest.useRealTimers())

    it('releases all waiters as soon as the first fetch succeeds', async () => {
      const first = remoteConfig.whenReady()
      const second = remoteConfig.whenReady()
      await remoteConfig.update()
      await Promise.all([first, second, remoteConfig.whenReady()])
    })

    it('waits through a cached read and releases on failure without stopping retries', async () => {
      await remoteConfigAtom.set({ config: { enabled: true } })
      ;(fetch as jest.Mock).mockRejectedValueOnce(new Error('offline'))
      const ready = jest.fn()
      void remoteConfig.whenReady().then(ready)
      await jest.advanceTimersByTimeAsync(1)
      expect(ready).not.toHaveBeenCalled()

      await remoteConfig.update()
      await jest.advanceTimersByTimeAsync(1)
      expect(ready).toHaveBeenCalledTimes(1)
      await expect(remoteConfigAtom.get()).resolves.toEqual({ config: { enabled: true } })

      config = { enabled: false }
      await remoteConfig.update()
      await expect(remoteConfig.getAll()).resolves.toEqual(config)
      await remoteConfig.whenReady()
    })

    it('shares one deadline across callers when the first fetch stalls', async () => {
      ;(fetch as jest.Mock).mockReturnValue(new Promise(() => {}))
      void remoteConfig.update()
      const ready = remoteConfig.whenReady()
      await jest.advanceTimersByTimeAsync(ms('4s'))
      const later = remoteConfig.whenReady()
      await jest.advanceTimersByTimeAsync(ms('1s'))
      await Promise.all([ready, later])
      await remoteConfig.whenReady()
    })
  })

  it('should get value for single key', (done) => {
    config = sampleConfig

    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 10,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })

    void remoteConfig.load()

    void remoteConfig.get(key).then((value) => {
      expect(value).toEqual(expectedValue)
      done()
    })
  })

  it('should update remoteConfigAtom', async () => {
    config = sampleConfig

    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 10,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })

    void remoteConfig.load()
    await remoteConfig.whenReady()

    const state = await remoteConfigAtom.get()
    expect(state).toEqual({
      remoteConfigUrl,
      config: expect.any(Object),
      lastModified: expect.any(String),
    })
  })

  it('should be working with undefined config', async () => {
    config = sampleConfig

    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      getBuildMetadata,
      remoteConfigAtom,
    })

    void remoteConfig.load()
    await remoteConfig.getAll()

    const remoteConfigUrl = await generateRemoteConfigUrl(getBuildMetadata)
    const state = await remoteConfigAtom.get()
    expect(state).toEqual({
      remoteConfigUrl,
      config: expect.any(Object),
      lastModified: expect.any(String),
    })
  })

  it('should get entire config', (done) => {
    config = sampleConfig

    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 10,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })

    void remoteConfig.load()

    void remoteConfig.getAll().then((config) => {
      expect(config).toEqual(sampleConfig)
      done()
    })
  })

  describe('request timeout', () => {
    beforeEach(() => {
      jest.useFakeTimers()
      remoteConfig = createRemoteConfig({
        errorTracking,
        freeze,
        logger,
        fetch,
        config: { remoteConfigUrl },
        getBuildMetadata,
        remoteConfigAtom,
      })
    })

    afterEach(() => {
      remoteConfig.stop()
      jest.restoreAllMocks()
      jest.useRealTimers()
    })

    it('retries a stalled fetch and ignores its late response', async () => {
      let finish!: (response: Response) => void
      const stalled = new Promise<Response>((resolve) => {
        finish = resolve
      })
      ;(fetch as jest.Mock).mockReturnValueOnce(stalled)
      config = { enabled: false }
      void remoteConfig.load()

      await jest.advanceTimersByTimeAsync(ms('20s'))
      await expect(remoteConfigAtom.get()).resolves.toMatchObject({ config })
      expect((fetch as jest.Mock).mock.calls[0][1].signal.aborted).toBe(true)

      const updateClock = jest.spyOn(SynchronizedTime, 'update')
      finish(
        Response.json({ data: { enabled: true } }, { headers: { Date: new Date(0).toUTCString() } })
      )
      await jest.advanceTimersByTimeAsync(1)
      expect(updateClock).not.toHaveBeenCalled()
      await expect(remoteConfigAtom.get()).resolves.toMatchObject({ config })
    })

    it('bounds requests that ignore abort and retries when one settles', async () => {
      let finish!: (response: Response) => void
      const stalled = new Promise<Response>((resolve) => {
        finish = resolve
      })
      ;(fetch as jest.Mock).mockReturnValueOnce(stalled).mockReturnValueOnce(new Promise(() => {}))
      config = { enabled: true }
      void remoteConfig.load()

      await jest.advanceTimersByTimeAsync(ms('1m'))
      expect(fetch).toHaveBeenCalledTimes(2)

      finish(Response.json({ data: { enabled: false } }))
      await jest.advanceTimersByTimeAsync(ms('5s'))
      await expect(remoteConfigAtom.get()).resolves.toMatchObject({ config })
    })
  })

  it('should capture the error on failing loading remote config with invalid JSON', async () => {
    ;(fetch as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        ok: true,
        headers: {
          get: () => new Date().toUTCString(),
        },
        json: async () => {
          throw new Error('Unexpected end of input')
        },
      })
    )

    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 1,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })

    void remoteConfig.load()

    await new Promise((resolve) => setTimeout(resolve, 100))
    const errors = await errorsAtom.get()

    const trackedError = errors.errors[0]!

    expect(trackedError.namespace).toEqual('remoteConfig')
    expect((trackedError.error as Error).message).toEqual(
      'Failed to parse remote config: invalid JSON'
    )
  })

  it('should capture the error when response.ok is false', async () => {
    ;(fetch as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        ok: false,
        status: 500,
        headers: {
          get: () => new Date().toUTCString(),
        },
        json: async () => ({ data: {} }),
      })
    )

    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 1,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })

    void remoteConfig.load()

    await new Promise((resolve) => setTimeout(resolve, 100))
    const errors = await errorsAtom.get()

    const trackedError = errors.errors[0]!

    expect(trackedError.namespace).toEqual('remoteConfig')
    expect((trackedError.error as Error).message).toEqual('Failed to fetch remote config: HTTP 500')
  })

  it('should trigger atom observer', (done) => {
    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 10,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })
    void remoteConfig.load()

    remoteConfigAtom.observe(({ config }) => {
      if (!isEmpty(config)) {
        expect(isEqual(config, sampleConfig)).toBeTruthy()
        done()
      }
    })

    config = sampleConfig
  })

  it('should trigger observer only when there are changes', (done) => {
    remoteConfig = createRemoteConfig({
      errorTracking,
      freeze,
      logger,
      fetch,
      config: {
        remoteConfigUrl,
        fetchInterval: 10,
      },
      getBuildMetadata,
      remoteConfigAtom,
    })
    void remoteConfig.load()

    let syncEvents = 0
    remoteConfigAtom.observe(({ config }) => {
      if (!isEmpty(config)) syncEvents++
    })

    config = sampleConfig

    setTimeout(() => {
      expect(syncEvents).toEqual(1)
      done()
    }, 50)
  })

  const sampleConfig = {
    infrastructure: {
      feeDelegationService: {
        servers: ['https://nf.a.exodus.io'],
      },
      'price-server': {
        server: 'https://pricing.a.exodus.io',
      },
      'affiliate-server': {
        server: 'https://exit-d.exodus.io',
      },
    },
  }
})
