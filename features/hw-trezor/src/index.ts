import {
  hardwareWalletThpCredentialsAtomDefinition,
  hardwareWalletPairingPromptAtomDefinition,
} from './atoms/index.js'
import trezorDiscoveryDefinition from './module/index.js'
import hardwareWalletTrezorPluginDefinition from './plugin/index.js'

import type { Feature } from '@exodus/dependency-types'

export type HwTrezorConfig = {
  transportType: string
  bluetoothScannerTimeout: number
}

const hardwareWalletTrezor = ({
  transportType = 'bluetooth',
  bluetoothScannerTimeout = 10_000,
}: Partial<HwTrezorConfig> = {}) => {
  return {
    id: 'hardwareWalletTrezor',
    definitions: [
      {
        definition: hardwareWalletThpCredentialsAtomDefinition,
      },
      {
        definition: hardwareWalletPairingPromptAtomDefinition,
      },
      {
        definition: trezorDiscoveryDefinition,
        config: { bluetoothScannerTimeout, transportType },
      },
      {
        definition: hardwareWalletTrezorPluginDefinition,
      },
    ],
  } as const satisfies Feature
}

export default hardwareWalletTrezor
