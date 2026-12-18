# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.0.7](https://github.com/ExodusMovement/exodus/compare/@exodus/fee-data-monitors@5.0.6...@exodus/fee-data-monitors@5.0.7) (2026-11-30)

### Performance Improvements

- **fee-data-monitors:** one fee map write per tick of monitor updates ([#49659](https://github.com/ExodusMovement/exodus/issues/49659)) ([b0905f8](https://github.com/ExodusMovement/exodus/commit/b0905f882f6f7595d12fe6e84cec33fc04109f32))

## [5.0.6](https://github.com/ExodusMovement/exodus/compare/@exodus/fee-data-monitors@5.0.5...@exodus/fee-data-monitors@5.0.6) (2026-09-29)

### Performance Improvements

- **fee-data-monitors:** publish a remote-config payload once, not once per asset ([#45993](https://github.com/ExodusMovement/exodus/issues/45993)) ([9150994](https://github.com/ExodusMovement/exodus/commit/915099470e925fbb3ba1621a48cb696558c69fd7))

## [5.0.5](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@5.0.4...@exodus/fee-data-monitors@5.0.5) (2026-02-24)

**Note:** Version bump only for package @exodus/fee-data-monitors

## [5.0.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@5.0.3...@exodus/fee-data-monitors@5.0.4) (2025-02-06)

### Bug Fixes

- fix: updateFee to store data as monitorFeeData (#11362)

## [5.0.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@5.0.2...@exodus/fee-data-monitors@5.0.3) (2024-12-06)

### License

- license: re-license under MIT license (#10355)

## [5.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@5.0.1...@exodus/fee-data-monitors@5.0.2) (2024-11-13)

### Bug Fixes

- fix: improve asset fee monitor resilience (#10432)

- fix: provide walletAccount when calling getDefaultPathIndexes (#10347)

## [5.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@5.0.0...@exodus/fee-data-monitors@5.0.1) (2024-10-16)

### Bug Fixes

- emit initial fee data ([#10024](https://github.com/ExodusMovement/exodus-hydra/issues/10024)) ([a7a1a9d](https://github.com/ExodusMovement/exodus-hydra/commit/a7a1a9d7cd67d1fc1f29445b1b8ca94272d403c5))

## [5.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@4.3.0...@exodus/fee-data-monitors@5.0.0) (2024-10-10)

### ⚠ BREAKING CHANGES

- use feeDataAtom instead of events (#9728)

### Features

- use feeDataAtom instead of events ([#9728](https://github.com/ExodusMovement/exodus-hydra/issues/9728)) ([65c9cb0](https://github.com/ExodusMovement/exodus-hydra/commit/65c9cb02b2bee23f687df41cc9adb7f69f6dac45))

### Bug Fixes

- fee data monitors stop call ([#9909](https://github.com/ExodusMovement/exodus-hydra/issues/9909)) ([7a7283e](https://github.com/ExodusMovement/exodus-hydra/commit/7a7283ee2a4e5bfbf519e098d6f7b289efb319d4))

## [4.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@4.2.1...@exodus/fee-data-monitors@4.3.0) (2024-08-21)

### Features

- convert fee-data-monitors to valid ESM ([#8585](https://github.com/ExodusMovement/exodus-hydra/issues/8585)) ([9d6260d](https://github.com/ExodusMovement/exodus-hydra/commit/9d6260d09cf6006c7607e518e349db74adf4b391))

## [4.2.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@4.2.0...@exodus/fee-data-monitors@4.2.1) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [4.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@4.1.1...@exodus/fee-data-monitors@4.2.0) (2024-04-23)

### Features

- type remaining API methods shipped with headless ([#6619](https://github.com/ExodusMovement/exodus-hydra/issues/6619)) ([d1ec08e](https://github.com/ExodusMovement/exodus-hydra/commit/d1ec08e695f0df2c9e63b01169c746ef872fe541))

## [4.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@4.1.0...@exodus/fee-data-monitors@4.1.1) (2024-03-12)

**Note:** Version bump only for package @exodus/fee-data-monitors

## [4.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@4.0.0...@exodus/fee-data-monitors@4.1.0) (2024-03-06)

### Features

- improve fee data monitor data consistency ([#5626](https://github.com/ExodusMovement/exodus-hydra/issues/5626)) ([1bfa728](https://github.com/ExodusMovement/exodus-hydra/commit/1bfa728b39838131d17074ba871a7b125ce191b1))

## [4.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@2.1.2...@exodus/fee-data-monitors@4.0.0) (2024-02-04)

### ⚠ BREAKING CHANGES

- fees-_ to fee-data-_ (#4186)

### Features

- fee-data redux module ([#4184](https://github.com/ExodusMovement/exodus-hydra/issues/4184)) ([6ff2eb2](https://github.com/ExodusMovement/exodus-hydra/commit/6ff2eb28cdf6087374af13728103786754cd5003))
- overwrite data instead of merging on load ([#4211](https://github.com/ExodusMovement/exodus-hydra/issues/4211)) ([73e7e43](https://github.com/ExodusMovement/exodus-hydra/commit/73e7e43083918a719fbcb89fee744254346f5516))

### Bug Fixes

- detect fee monitor by feature flag ([#5596](https://github.com/ExodusMovement/exodus-hydra/issues/5596)) ([8220caa](https://github.com/ExodusMovement/exodus-hydra/commit/8220caaef18e2cc47e6368af992a9fa6c9184207))

### Code Refactoring

- fees-_ to fee-data-_ ([#4186](https://github.com/ExodusMovement/exodus-hydra/issues/4186)) ([4db29e8](https://github.com/ExodusMovement/exodus-hydra/commit/4db29e855369d581dc0d164a9b4c39d73f0e1206))

## [3.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-data-monitors@2.1.2...@exodus/fee-data-monitors@3.0.0) (2023-09-22)

### ⚠ BREAKING CHANGES

- fees-_ to fee-data-_ (#4186)

### Features

- fee-data redux module ([#4184](https://github.com/ExodusMovement/exodus-hydra/issues/4184)) ([6ff2eb2](https://github.com/ExodusMovement/exodus-hydra/commit/6ff2eb28cdf6087374af13728103786754cd5003))

### Code Refactoring

- fees-_ to fee-data-_ ([#4186](https://github.com/ExodusMovement/exodus-hydra/issues/4186)) ([4db29e8](https://github.com/ExodusMovement/exodus-hydra/commit/4db29e855369d581dc0d164a9b4c39d73f0e1206))

## 2.1.2 (2023-09-19)

**Note:** Version bump only for package @exodus/fee-data-monitors

## [2.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-monitors@2.1.0...@exodus/fee-monitors@2.1.1) (2023-08-22)

### Bug Fixes

- stop ongoing operations in plugin ([#3252](https://github.com/ExodusMovement/exodus-hydra/issues/3252)) ([e9084e6](https://github.com/ExodusMovement/exodus-hydra/commit/e9084e6480bc86b521b5828a703b0919b2b7abc2))

## [2.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/fee-monitors@2.0.0...@exodus/fee-monitors@2.1.0) (2023-07-27)

### Features

- add fees api ([#2987](https://github.com/ExodusMovement/exodus-hydra/issues/2987)) ([d4ddd1c](https://github.com/ExodusMovement/exodus-hydra/commit/d4ddd1ce53327512d41d35fa148807795698bdea))
- sync fees on load ([#2988](https://github.com/ExodusMovement/exodus-hydra/issues/2988)) ([a319a31](https://github.com/ExodusMovement/exodus-hydra/commit/a319a313d0595ce1dc88e3e7d78803e779ffbf4c))

## [2.0.0](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/fee-monitors@1.1.0...@exodus/fee-monitors@2.0.0) (2023-07-26)

### ⚠ BREAKING CHANGES

- fee-monitors feature (#2930)

### Features

- fee-monitors feature ([#2930](https://github.com/ExodusMovement/exodus-hydra.git/issues/2930)) ([9c0a6a0](https://github.com/ExodusMovement/exodus-hydra.git/commit/9c0a6a0967599fd4007c6987d0ebc539a4bbcb40))

## [1.1.0](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/fee-monitors@1.0.1...@exodus/fee-monitors@1.1.0) (2023-07-24)

### Features

- move fees asset load to start event ([#2611](https://github.com/ExodusMovement/exodus-hydra.git/issues/2611)) ([2575ba6](https://github.com/ExodusMovement/exodus-hydra.git/commit/2575ba6a07c58f86cf344ab0f807377c13002d70))

## [1.0.1](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/fee-monitors@1.0.0...@exodus/fee-monitors@1.0.1) (2023-05-31)

**Note:** Version bump only for package @exodus/fee-monitors
