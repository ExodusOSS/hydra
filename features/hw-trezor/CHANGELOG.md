# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.8.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.8.2...@exodus/hw-trezor@1.8.3) (2026-06-05)

### Bug Fixes

- **hw-trezor:** tighten DI factory and atom types ([#16608](https://github.com/ExodusMovement/exodus-hydra/issues/16608)) ([019cf32](https://github.com/ExodusMovement/exodus-hydra/commit/019cf326e82fa598f434b36e4dd485c453a6ebe8))

## [1.8.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.8.1...@exodus/hw-trezor@1.8.2) (2026-05-14)

### Bug Fixes

- **hw-trezor:** stop BLE listener after scan settles without a connection ([#16570](https://github.com/ExodusMovement/exodus-hydra/issues/16570)) ([a52fac3](https://github.com/ExodusMovement/exodus-hydra/commit/a52fac370416f18c235d67200a0d908105315a3a)), closes [exodus-mobile#39229](https://github.com/ExodusMovement/exodus-mobile/issues/39229) [ExodusMovement/exodus-mobile#39229](https://github.com/ExodusMovement/exodus-mobile/issues/39229)

## [1.8.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.8.0...@exodus/hw-trezor@1.8.1) (2026-05-11)

### Bug Fixes

- fix(hw-trezor): preserve stored credentials when pairing fails (#16432)

## [1.8.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.6.0...@exodus/hw-trezor@1.8.0) (2026-02-22)

### Features

- feat: support signing ETH messages (#15307)

### Bug Fixes

- fix: always pass walletAccount for ensureDevice (#15327)

## [1.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.6.0...@exodus/hw-trezor@1.7.0) (2026-02-19)

### Features

- feat: support signing ETH messages (#15307)

## [1.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.5.2...@exodus/hw-trezor@1.6.0) (2026-01-21)

### Features

- feat: trezor passphrase support (#14965)

## [1.5.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.5.1...@exodus/hw-trezor@1.5.2) (2026-01-08)

### Bug Fixes

- fix: pass additional info for hw-trezor (#14853)

## [1.5.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.5.0...@exodus/hw-trezor@1.5.1) (2025-12-17)

### Bug Fixes

- fix: don't call storage atom until after unlock (#14675)

## [1.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.3.0...@exodus/hw-trezor@1.5.0) (2025-12-11)

### Features

- feat(hw-trezor): include bridge to bluetoothScannerTimeout check (#14490)

- feat: support XRP in hw-trezor and hw-ledger (#14600)

- feat: throw device unininitialized error for hw (#14601)

### Bug Fixes

- fix: various trezor and hardware-wallets fixes (#14502)

## [1.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.3.0...@exodus/hw-trezor@1.4.0) (2025-11-28)

### Features

- feat(hw-trezor): include bridge to bluetoothScannerTimeout check (#14490)

### Bug Fixes

- fix: various trezor and hardware-wallets fixes (#14502)

## [1.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.2.0...@exodus/hw-trezor@1.3.0) (2025-11-25)

### Features

- feat: pass transport type in hw-trezor config (#14461)

## [1.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/hw-trezor@1.1.0...@exodus/hw-trezor@1.2.0) (2025-11-13)

### Features

- feat: trezor bluetooth (#14374)

## 1.1.0 (2025-10-15)

### Features

- feat: add trezor safe 7 support (#13965)
