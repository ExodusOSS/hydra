import { createInMemoryAtom } from '@exodus/atoms'

import { TrezorDevice } from '../device.js'
import { TrezorDiscovery } from '../discovery.js'
import type { ExodusTrezorEvents } from '../exodus-trezor-events.js'

jest.mock('../exodus-trezor-events', () => {
  return {
    ExodusTrezorEvents: jest.fn(),
  }
})

// oxlint-disable-next-line typescript/no-require-imports
const { ExodusTrezorEvents: MockedExodusTrezorEvents } = require('../exodus-trezor-events')

describe('TrezorDiscovery', () => {
  let mockPlatformInfo: any
  let mockPairingPromptAtom: any
  let mockThpCredentialsAtom: any
  let mockLogger: any
  let mockConfig: any

  beforeEach(() => {
    mockPlatformInfo = {
      get: jest.fn().mockResolvedValue({
        device: { manufacturer: 'Test Device' },
      }),
    }
    mockPairingPromptAtom = {
      get: jest.fn().mockResolvedValue({}),
      set: jest.fn().mockResolvedValue({}),
    }
    mockThpCredentialsAtom = {
      get: jest.fn().mockResolvedValue({}),
      set: jest.fn().mockResolvedValue({}),
    }
    mockLogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    }
    mockConfig = {
      transportType: 'bluetooth',
      bluetoothScannerTimeout: 10_000,
    }
  })

  it('should create TrezorDiscovery instance', () => {
    const assetsAtom = createInMemoryAtom({ defaultValue: { value: {} } })
    const discovery = new TrezorDiscovery(
      mockPlatformInfo,
      mockPairingPromptAtom,
      mockThpCredentialsAtom,
      mockLogger,
      mockConfig,
      assetsAtom
    )
    expect(discovery).toBeInstanceOf(TrezorDiscovery)
  })

  it('should have connected property', () => {
    const assetsAtom = createInMemoryAtom({ defaultValue: { value: {} } })
    const discovery = new TrezorDiscovery(
      mockPlatformInfo,
      mockPairingPromptAtom,
      mockThpCredentialsAtom,
      mockLogger,
      mockConfig,
      assetsAtom
    )
    expect(discovery.connected).toBeFalsy()
  })

  describe('scan', () => {
    let assetsAtom: any
    let eventsInstance: any
    let errorHandlers: ((err: unknown) => void)[]

    const buildDiscovery = (config = mockConfig) =>
      new TrezorDiscovery(
        mockPlatformInfo,
        mockPairingPromptAtom,
        mockThpCredentialsAtom,
        mockLogger,
        config,
        assetsAtom
      )

    beforeEach(() => {
      assetsAtom = createInMemoryAtom({ defaultValue: { value: {} } })
      errorHandlers = []
      eventsInstance = {
        on: jest.fn((event: string, handler: (err: unknown) => void) => {
          if (event === 'error') errorHandlers.push(handler)
        }),
        init: jest.fn(),
        deinit: jest.fn(),
        processThpCodeEntry: jest.fn(),
        getThpCredentials: jest.fn(),
        connected: false,
      }
      MockedExodusTrezorEvents.mockImplementation(() => eventsInstance)
      mockConfig = {
        transportType: 'bluetooth',
        bluetoothScannerTimeout: 0,
      }
    })

    it('calls stopScan when the bluetooth scan timeout elapses without a connected device', async () => {
      eventsInstance.connected = false
      const discovery = buildDiscovery()

      await discovery.scan()

      expect(eventsInstance.deinit).toHaveBeenCalledTimes(1)
    })

    it('does not call stopScan when a device is connected by the time scan settles', async () => {
      const discovery = buildDiscovery()
      // Simulate a device connecting during the scan window.
      eventsInstance.init.mockImplementation(() => {
        eventsInstance.connected = true
      })

      await discovery.scan()

      expect(eventsInstance.deinit).not.toHaveBeenCalled()
    })

    it('calls stopScan and re-throws when the events error handler fires without a connected device', async () => {
      const discovery = buildDiscovery()
      const error = new Error('bluetooth unavailable')

      // Reject from the error handler the moment init is called, before the
      // bluetoothScannerTimeout resolves.
      eventsInstance.init.mockImplementation(() => {
        errorHandlers.forEach((handler) => handler(error))
      })

      await expect(discovery.scan()).rejects.toBe(error)
      expect(eventsInstance.deinit).toHaveBeenCalledTimes(1)
    })

    it('does not call stopScan when scan rejects but a device is already connected', async () => {
      const discovery = buildDiscovery()
      const error = new Error('post-connection failure')

      eventsInstance.init.mockImplementation(() => {
        eventsInstance.connected = true
        errorHandlers.forEach((handler) => handler(error))
      })

      await expect(discovery.scan()).rejects.toBe(error)
      expect(eventsInstance.deinit).not.toHaveBeenCalled()
    })
  })

  describe('submitPairingCode', () => {
    const previousCredentials = {
      knownCredentials: [{ trezorStaticPubkey: 'aa' }, { trezorStaticPubkey: 'bb' }],
    }

    let storedCredentials: any
    let eventsInstance: any
    let discovery: TrezorDiscovery

    beforeEach(async () => {
      storedCredentials = previousCredentials

      mockThpCredentialsAtom = {
        get: jest.fn(async () => storedCredentials),
        set: jest.fn(async (val: any) => {
          storedCredentials = val
        }),
      }
      mockPairingPromptAtom = {
        get: jest.fn().mockResolvedValue(false),
        set: jest.fn().mockImplementation(async () => {}),
      }
      mockConfig = {
        transportType: 'bluetooth',
        bluetoothScannerTimeout: 0,
      }

      eventsInstance = {
        on: jest.fn(),
        init: jest.fn(),
        deinit: jest.fn(),
        processThpCodeEntry: jest.fn(),
        getThpCredentials: jest.fn(),
        connected: false,
      }
      MockedExodusTrezorEvents.mockImplementation(() => eventsInstance)

      discovery = new TrezorDiscovery(
        mockPlatformInfo,
        mockPairingPromptAtom,
        mockThpCredentialsAtom,
        mockLogger,
        mockConfig,
        createInMemoryAtom({ defaultValue: { value: {} } })
      )

      // Simulate unlocked wallet that previously paired devices.
      await discovery.onUnlock()
      // Establish #events so submitPairingCode has something to call.
      await discovery.scan()
    })

    it('preserves previously stored credentials when processThpCodeEntry throws', async () => {
      eventsInstance.processThpCodeEntry.mockRejectedValue(new Error('wrong code'))

      await expect(discovery.submitPairingCode('bad-code')).rejects.toThrow('wrong code')

      expect(mockThpCredentialsAtom.set).not.toHaveBeenCalledWith(undefined)
      expect(storedCredentials).toEqual(previousCredentials)
      expect(mockPairingPromptAtom.set).toHaveBeenLastCalledWith(false)
    })

    it('persists new credentials when processThpCodeEntry succeeds', async () => {
      const newCredentials = {
        knownCredentials: [
          { trezorStaticPubkey: 'aa' },
          { trezorStaticPubkey: 'bb' },
          { trezorStaticPubkey: 'cc' },
        ],
      }
      eventsInstance.processThpCodeEntry.mockResolvedValue(newCredentials)
      eventsInstance.getThpCredentials.mockResolvedValue({ trezorStaticPubkey: 'cc-autoconnect' })

      const result = await discovery.submitPairingCode('good-code')

      expect(result).toEqual({
        knownCredentials: [
          { trezorStaticPubkey: 'aa' },
          { trezorStaticPubkey: 'bb' },
          { trezorStaticPubkey: 'cc-autoconnect' },
        ],
      })
      expect(mockThpCredentialsAtom.set).toHaveBeenCalledWith(result)
      expect(storedCredentials).toEqual(result)
    })
  })
})

describe('TrezorDevice', () => {
  let mockEvents: ExodusTrezorEvents
  let mockDescriptor: any
  let mockAssets: Record<string, { name: string; baseAsset: { name: string }; assetType: string }>

  beforeEach(() => {
    mockEvents = {
      getAddress: jest.fn(),
      getXPub: jest.fn(),
      getPublicKey: jest.fn(),
      signTransaction: jest.fn(),
    } as any

    mockDescriptor = {
      name: 'Test Trezor',
      manufacturer: 'trezor',
      model: 'Safe 7',
      transport: 'tcp',
    }

    // Create mock assets for trezor-meta
    // Safe 7 supports these base assets according to trezor-meta
    mockAssets = {
      bcash: { name: 'bcash', baseAsset: { name: 'bcash' }, assetType: 'BITCOIN_LIKE' },
      bitcoin: { name: 'bitcoin', baseAsset: { name: 'bitcoin' }, assetType: 'BITCOIN_LIKE' },
      bitcoinregtest: {
        name: 'bitcoinregtest',
        baseAsset: { name: 'bitcoinregtest' },
        assetType: 'BITCOIN_LIKE',
      },
      cardano: { name: 'cardano', baseAsset: { name: 'cardano' }, assetType: 'CARDANO' },
      dogecoin: { name: 'dogecoin', baseAsset: { name: 'dogecoin' }, assetType: 'BITCOIN_LIKE' },
      ethereum: { name: 'ethereum', baseAsset: { name: 'ethereum' }, assetType: 'ETHEREUM_LIKE' },
      ethereumclassic: {
        name: 'ethereumclassic',
        baseAsset: { name: 'ethereumclassic' },
        assetType: 'ETHEREUM_LIKE',
      },
      litecoin: { name: 'litecoin', baseAsset: { name: 'litecoin' }, assetType: 'BITCOIN_LIKE' },
      ripple: { name: 'ripple', baseAsset: { name: 'ripple' }, assetType: 'RIPPLE' },
      solana: { name: 'solana', baseAsset: { name: 'solana' }, assetType: 'SOLANA' },
      stellar: { name: 'stellar', baseAsset: { name: 'stellar' }, assetType: 'STELLAR' },
      zcash: { name: 'zcash', baseAsset: { name: 'zcash' }, assetType: 'BITCOIN_LIKE' },
      // Add a token that should be filtered out
      'ethereum-usdc': {
        name: 'ethereum-usdc',
        baseAsset: { name: 'ethereum' },
        assetType: 'ETHEREUM_ERC20',
      },
    }
  })

  it('should create TrezorDevice instance', () => {
    const device = new TrezorDevice(mockEvents, mockDescriptor, mockAssets)
    expect(device).toBeInstanceOf(TrezorDevice)
    expect(device.descriptor).toBe(mockDescriptor)
  })

  it('should list supported assets', async () => {
    const device = new TrezorDevice(mockEvents, mockDescriptor, mockAssets)
    const assets = await device.listSupportedAssetNames()
    // Should include base assets for Safe 7 model (which includes solana)
    expect(assets).toContain('bitcoin')
    expect(assets).toContain('ethereum')
    expect(assets).toContain('solana')
    // Should not include tokens
    expect(assets).not.toContain('ethereum-usdc')
  })
})
