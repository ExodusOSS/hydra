import { TrezorDiscovery } from './discovery.js'
import type { Logger } from '@exodus/logger'
import type { Atom } from '@exodus/atoms'
import type { PlatformInfoAdapter } from '@exodus/platform-info'
import type { HwTrezorConfig } from '../index.js'
import type { Asset, ThpCredentialsAtom } from './types.js'

export type Dependencies = {
  platformInfo: PlatformInfoAdapter
  hardwareWalletPairingPromptAtom: Atom<boolean>
  hardwareWalletThpCredentialsAtom: ThpCredentialsAtom
  logger: Logger
  config: HwTrezorConfig
  assetsAtom: Atom<{ value: Record<string, Asset> }>
}

const createTrezorDiscovery = (deps: Dependencies) =>
  new TrezorDiscovery(
    deps.platformInfo,
    deps.hardwareWalletPairingPromptAtom,
    deps.hardwareWalletThpCredentialsAtom,
    deps.logger,
    deps.config,
    deps.assetsAtom
  )

export default {
  id: 'trezorDiscovery',
  type: 'module',
  factory: createTrezorDiscovery,
  dependencies: [
    'platformInfo',
    'hardwareWalletPairingPromptAtom',
    'hardwareWalletThpCredentialsAtom',
    'logger',
    'config',
    'assetsAtom',
  ],
  public: true,
} as const
