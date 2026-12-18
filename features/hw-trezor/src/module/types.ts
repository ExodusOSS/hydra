import type { Atom } from '@exodus/atoms'

// THP (Trezor Host Protocol) pairing credentials. The credential payloads are
// opaque to hw-trezor; they're produced and consumed by @exodus/trezor-events.
// Only `credential` and `autoconnect` are referenced by trezor-events itself
// when matching/upgrading entries — everything else is pass-through.
export type ThpCredential = {
  credential?: string
  autoconnect?: boolean
  [key: string]: unknown
}

export type ThpPairingCredentials = {
  knownCredentials: ThpCredential[]
}

export type ThpCredentialsAtom = Atom<ThpPairingCredentials | undefined>

// Asset entries consumed by trezor-meta helpers, including the top-level
// `name` used to distinguish tokens from base assets.
export type Asset = {
  name: string
  baseAsset: { name: string }
}

// Constructor config accepted by ExodusTrezorEvents (forwarded to TrezorEvents).
export type TrezorEventsConfig = {
  appName: string
  hostName: string
  pairingCredentials?: ThpPairingCredentials
}

// EIP-712 typed-data structures used when signing Ethereum messages on a Trezor
// device. `domain` carries the standard optional EIP-712 domain fields; `message`
// is structured data whose layout is described by `types`/`primaryType`. The data
// is forwarded as-is to @exodus/trezor-events, so the shapes only describe what
// callers pass rather than imposing new runtime behaviour.
export interface EIP712Domain {
  name?: string
  version?: string
  chainId?: bigint | number
  verifyingContract?: string
  salt?: string
}

// EIP-712 message values: primitives plus nested structs/arrays. bigint and Buffer
// are included because some signers carry `BigInt(...)`/buffer payloads through the
// typed-data before encoding.
export type EIP712Value =
  | string
  | number
  | bigint
  | boolean
  | null
  | Buffer
  | readonly EIP712Value[]
  | { readonly [key: string]: EIP712Value }

export type EIP712TypedData = {
  types: Record<string, { name: string; type: string }[]>
  primaryType: string
  domain: EIP712Domain
  message: Record<string, EIP712Value>
}
