import { TrezorDevice } from './device.js'
import { ExodusTrezorEvents } from './exodus-trezor-events.js'
import type { PlatformInfoAdapter } from '@exodus/platform-info'
import type { Logger } from '@exodus/logger'
import assert from 'minimalistic-assert'

import type {
  HardwareWalletDescriptor,
  HardwareWalletDiscovery,
  TransportTypes,
  TrezorManufacturer,
} from '@exodus/hw-common'
import { DeviceUninitializedError } from '@exodus/hw-common'
import type { Atom } from '@exodus/atoms'
import type { HwTrezorConfig } from '../index.js'
import type { Asset, ThpCredentialsAtom, ThpPairingCredentials } from './types.js'

export class TrezorDiscovery implements HardwareWalletDiscovery {
  #events?: ExodusTrezorEvents
  #pairingPromptAtom: Atom<boolean>
  #thpCredentialsAtom: ThpCredentialsAtom
  #platformInfo: PlatformInfoAdapter
  #transportType: string
  #logger: Logger
  #bluetoothScannerTimeout: number
  #assetsAtom: Atom<{ value: Record<string, Asset> }>
  #listPromise?: Promise<HardwareWalletDescriptor[]>
  #isUnlocked: boolean = false
  #cachedCredentials: ThpPairingCredentials | undefined = undefined
  #pendingCredentialsUpdate: ThpPairingCredentials | undefined = undefined

  constructor(
    platformInfo: PlatformInfoAdapter,
    pairingPromptAtom: Atom<boolean>,
    thpCredentialsAtom: ThpCredentialsAtom,
    logger: Logger,
    config: HwTrezorConfig,
    assetsAtom: Atom<{ value: Record<string, Asset> }>
  ) {
    this.#pairingPromptAtom = pairingPromptAtom
    this.#thpCredentialsAtom = thpCredentialsAtom
    this.#platformInfo = platformInfo
    this.#assetsAtom = assetsAtom
    assert(typeof config.transportType === 'string', 'config.transportType must be a string')
    this.#transportType = config.transportType
    this.#logger = logger
    assert(
      typeof config.bluetoothScannerTimeout === 'number',
      'Required config.bluetoothScannerTimeout must be a number'
    )
    this.#bluetoothScannerTimeout = config.bluetoothScannerTimeout
  }

  scan = async () => {
    if (!this.#events) {
      const platformInfo = await this.#platformInfo.get()
      this.#events = new ExodusTrezorEvents({
        appName: 'Exodus',
        hostName: `${platformInfo.device?.manufacturer} Device`,
        pairingCredentials: this.#cachedCredentials,
      })
    }

    try {
      return await new Promise<void>((resolve, reject) => {
        this.#events!.on('error', reject)
        this.#events!.init({
          transport: this.#transportType,
        })
        if (['bluetooth', 'bridge'].includes(this.#transportType)) {
          setTimeout(resolve, this.#bluetoothScannerTimeout)
        }
      })
    } finally {
      // If the scan settled without a device connecting, tear down the
      // listener. Otherwise nearby-devices events fired after this point
      // would re-trigger auto-connect / pairing prompts without the user
      // explicitly asking to scan again. Matches `LedgerDiscovery.scan()`,
      // which calls `stopScan()` on the same code path.
      if (!this.connected) {
        this.stopScan()
      }
    }
  }

  stopScan = () => {
    try {
      this.#events?.deinit()
    } catch (e) {
      this.#logger.warn(`Trezor events deinit threw error: ${e}`)
    }
  }

  list: () => Promise<HardwareWalletDescriptor[]> = async () => {
    if (this.#listPromise) {
      return this.#listPromise
    }

    this.#listPromise = this.#listInternal()

    try {
      return await this.#listPromise
    } finally {
      this.#listPromise = undefined
    }
  }

  #listInternal = async (): Promise<HardwareWalletDescriptor[]> => {
    if (!this.#events?.connected || (await this.#pairingPromptAtom.get())) {
      return []
    }

    const features = await this.#events.features()

    if (features && !features.initialized) {
      throw new DeviceUninitializedError()
    }

    if (!this.#events.device.isPaired()) {
      await this.#pairingPromptAtom.set(true)
      return []
    }

    const events = this.#events
    const { value: assets } = await this.#assetsAtom.get()
    const descriptor = {
      name: features.label,
      manufacturer: 'trezor' as TrezorManufacturer,
      model: features.model,
      transport: this.#transportType as TransportTypes,
      internalDescriptor: features.device_id,
      async get() {
        return new TrezorDevice(events!, this, assets)
      },
    }

    return [descriptor]
  }

  get connected() {
    return this.#events?.connected ?? false
  }

  submitPairingCode = async (code: string): Promise<ThpPairingCredentials | undefined> => {
    let result: ThpPairingCredentials | undefined
    try {
      // Complete initial pairing with the code
      result = await this.#events?.processThpCodeEntry(code)

      // Request autoconnect credentials so future connections don't require confirmation
      try {
        const autoconnectCredential = await this.#events?.getThpCredentials(true)
        this.#logger.debug('Got autoconnect credentials:', autoconnectCredential)

        // Update result with autoconnect credential
        if (result?.knownCredentials && autoconnectCredential) {
          // Replace the last credential (the one we just created) with the autoconnect version
          result.knownCredentials[result.knownCredentials.length - 1] = autoconnectCredential
        }
      } catch (autoconnectError) {
        // Log but don't fail pairing if autoconnect request fails
        this.#logger.warn('Failed to get autoconnect credentials:', autoconnectError)
      }

      // Only persist credentials on a successful pairing. A thrown
      // processThpCodeEntry (wrong code, transport error, device disconnect,
      // user cancellation) leaves `result` undefined; persisting that would
      // wipe the full knownCredentials list and force the user to physically
      // re-pair every previously paired Trezor.
      if (result !== undefined) {
        this.#cachedCredentials = result

        if (this.#isUnlocked) {
          await this.#thpCredentialsAtom.set(result)
        } else {
          this.#pendingCredentialsUpdate = result
        }
      }
    } finally {
      // Clearing the prompt on both success and failure is intentional — the
      // UI needs to leave the pairing screen either way.
      await this.#pairingPromptAtom.set(false)
    }

    return result
  }

  clearPairingPrompt = async () => {
    await this.#pairingPromptAtom.set(false)
  }

  stop = async () => {
    this.stopScan()
  }

  onUnlock = async () => {
    this.#isUnlocked = true

    if (this.#pendingCredentialsUpdate) {
      await this.#thpCredentialsAtom.set(this.#pendingCredentialsUpdate)
      this.#pendingCredentialsUpdate = undefined
    } else {
      this.#cachedCredentials = await this.#thpCredentialsAtom.get()
    }
  }

  onLock = () => {
    this.#isUnlocked = false
  }
}
