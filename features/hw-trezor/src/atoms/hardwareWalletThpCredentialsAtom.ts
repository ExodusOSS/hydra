import { createStorageAtomFactory } from '@exodus/atoms'
import type { Storage } from '@exodus/storage-interface'
import type { Definition } from '@exodus/dependency-types'

import type { ThpPairingCredentials } from '../module/types.js'

type Dependencies = {
  storage: Storage<ThpPairingCredentials>
}

export const hardwareWalletThpCredentialsAtomDefinition = {
  id: 'hardwareWalletThpCredentialsAtom',
  type: 'atom',
  factory: ({ storage }: Dependencies) =>
    createStorageAtomFactory<ThpPairingCredentials>({ storage })({
      key: 'hardwareWalletThpCredentials',
    }),
  dependencies: ['storage'],
  public: false,
} as const satisfies Definition
