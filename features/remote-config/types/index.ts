import type { Atom } from '@exodus/atoms'

export type Fetch = typeof fetch

export type GetBuildMetadata = () => Promise<{
  appId: string
  build: string
  dev: boolean
  deviceModel: string
  osName: string
  platformName: string
  platformVersion?: string
  version: string
}>

export type RemoteConfigData = {
  config?: Record<string, any>
  lastModified?: string | null
  remoteConfigUrl?: string
}

export type RemoteConfigType = {
  /** For injected modules reading the config atom. Waits for the first attempt or up to five seconds. */
  whenReady?(): Promise<void>
  load(): Promise<void>
  stop(): void
  update(): void
  get(key: string): Promise<string | undefined>
  getAll(): Promise<Record<string, any>>
  remoteConfigAtom: Atom<RemoteConfigData>
}

export type Port = {
  emit(event: string, value: any): void
}

export type Freeze = <T>(val: T) => T
