# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.3.2](https://github.com/ExodusMovement/exodus/compare/@exodus/connected-origins@4.3.1...@exodus/connected-origins@4.3.2) (2026-11-20)

### Bug Fixes

- **connected-origins:** stop one failed address lookup from failing writes ([#49612](https://github.com/ExodusMovement/exodus/issues/49612)) ([9f7af70](https://github.com/ExodusMovement/exodus/commit/9f7af7094330280dcde6b2a2d471b53b035fb961))

## [4.3.1](https://github.com/ExodusMovement/exodus/compare/@exodus/connected-origins@4.3.0...@exodus/connected-origins@4.3.1) (2026-10-09)

**Note:** Version bump only for package @exodus/connected-origins

## [4.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@4.2.0...@exodus/connected-origins@4.3.0) (2025-03-17)

### Features

- feat: update connected accounts on wallet account change (#11788)

## [4.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@4.1.1...@exodus/connected-origins@4.2.0) (2025-03-17)

### Features

- feat: store addresses for connected assets by account (#11780)

## [4.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@4.1.0...@exodus/connected-origins@4.1.1) (2024-12-06)

### License

- license: re-license under MIT license (#10355)

## [4.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@4.0.0...@exodus/connected-origins@4.1.0) (2024-11-07)

### Features

- persist connected wallet-account ([#10368](https://github.com/ExodusMovement/exodus-hydra/issues/10368)) ([60f1239](https://github.com/ExodusMovement/exodus-hydra/commit/60f1239b70292511d0dd97a313355e832510d2e3))
- use atoms v9 ([#9651](https://github.com/ExodusMovement/exodus-hydra/issues/9651)) ([524aa61](https://github.com/ExodusMovement/exodus-hydra/commit/524aa61f69c81e6ac00b2f94ea830688a105b3e4))

## [4.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.4.0...@exodus/connected-origins@4.0.0) (2024-09-24)

### ⚠ BREAKING CHANGES

- **connected-origins:** stop emitting events (#9456)

### Code Refactoring

- **connected-origins:** stop emitting events ([#9456](https://github.com/ExodusMovement/exodus-hydra/issues/9456)) ([c29215a](https://github.com/ExodusMovement/exodus-hydra/commit/c29215a2c4650a6e3543be72d841e56022ca85d1))

## [3.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.3.4...@exodus/connected-origins@3.4.0) (2024-08-29)

### Features

- **connected-origins:** switch to proper ESM ([#8743](https://github.com/ExodusMovement/exodus-hydra/issues/8743)) ([b941d3e](https://github.com/ExodusMovement/exodus-hydra/commit/b941d3e83cfc353b82fabe08ee6b946c61b48da3))

## [3.3.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.3.3...@exodus/connected-origins@3.3.4) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [3.3.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.3.2...@exodus/connected-origins@3.3.3) (2024-07-18)

**Note:** Version bump only for package @exodus/connected-origins

## [3.3.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.3.1...@exodus/connected-origins@3.3.2) (2024-07-15)

- Improves deduping of connectedOriginsAtom @exodus/connected-origins

## [3.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.3.0...@exodus/connected-origins@3.3.1) (2024-05-09)

### Bug Fixes

- improve `onUnlock` performance by not awaiting ([#6858](https://github.com/ExodusMovement/exodus-hydra/issues/6858)) ([53e0866](https://github.com/ExodusMovement/exodus-hydra/commit/53e08668d6eb89ab9eb5c04a3d3803b2da3ac97a))
- missing dependencies ([#5322](https://github.com/ExodusMovement/exodus-hydra/issues/5322)) ([01efedc](https://github.com/ExodusMovement/exodus-hydra/commit/01efedc7508fb14925277fdcd388afb721ac3dd1))

## [3.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.2.0...@exodus/connected-origins@3.3.0) (2023-09-07)

### Features

- connected-origins redux module ([#3908](https://github.com/ExodusMovement/exodus-hydra/issues/3908)) ([3317b96](https://github.com/ExodusMovement/exodus-hydra/commit/3317b965ed5912b11612e73747f2dc13605ebc0c))

## [3.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.1.1...@exodus/connected-origins@3.2.0) (2023-09-07)

### Features

- **connected-origins:** remove atom suffix to event ([#3897](https://github.com/ExodusMovement/exodus-hydra/issues/3897)) ([1dae6dd](https://github.com/ExodusMovement/exodus-hydra/commit/1dae6ddc3cf681e718913ca1f9edc3bb97be5145))

## [3.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.1.0...@exodus/connected-origins@3.1.1) (2023-08-29)

### Bug Fixes

- add observing atoms to unlock if conditional ([#3726](https://github.com/ExodusMovement/exodus-hydra/issues/3726)) ([1112fc5](https://github.com/ExodusMovement/exodus-hydra/commit/1112fc5e1a6731d3d97b4e20541a96d4ba06a228))

## [3.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@3.0.0...@exodus/connected-origins@3.1.0) (2023-08-24)

### Features

- add atom observer in connected-origins plugin ([#3580](https://github.com/ExodusMovement/exodus-hydra/issues/3580)) ([fd945dd](https://github.com/ExodusMovement/exodus-hydra/commit/fd945ddfa48e08e216962e5091057ea66282081b))

## [3.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/connected-origins@2.0.0...@exodus/connected-origins@3.0.0) (2023-08-01)

### ⚠ BREAKING CHANGES

- **connected-origins:** update connected origins add api (#3031)

### Code Refactoring

- **connected-origins:** update connected origins add api ([#3031](https://github.com/ExodusMovement/exodus-hydra/issues/3031)) ([c5da33f](https://github.com/ExodusMovement/exodus-hydra/commit/c5da33f126e311ea28155182c7117f1fbde4a2a5))

## [2.0.0](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/connected-origins@1.1.3...@exodus/connected-origins@2.0.0) (2023-07-04)

### ⚠ BREAKING CHANGES

- export feature definition from connected origins (#2164)

### Features

- export feature definition from connected origins ([#2164](https://github.com/ExodusMovement/exodus-hydra.git/issues/2164)) ([b1fd09d](https://github.com/ExodusMovement/exodus-hydra.git/commit/b1fd09d7d05d2088f4e12da80a983850d91659f5))

## [1.1.3](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/connected-origins@1.1.2...@exodus/connected-origins@1.1.3) (2023-06-21)

### Performance Improvements

- prevent writing same value to atoms ([#2078](https://github.com/ExodusMovement/exodus-hydra.git/issues/2078)) ([bd901b4](https://github.com/ExodusMovement/exodus-hydra.git/commit/bd901b40a10c8983f2fe6fbb10c9dc8a81ccbd60))

## [1.1.2](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/connected-origins@1.1.1...@exodus/connected-origins@1.1.2) (2023-05-25)

### Bug Fixes

- prevent write action on clearing connected-origins atom ([#1701](https://github.com/ExodusMovement/exodus-hydra.git/issues/1701)) ([1fa2b3c](https://github.com/ExodusMovement/exodus-hydra.git/commit/1fa2b3ce34c9b0928f4ad11ec27fc6687c74e2ca))

## [1.1.1](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/connected-origins@1.1.0...@exodus/connected-origins@1.1.1) (2023-02-02)

### Bug Fixes

- update connected-origins publish path ([#838](https://github.com/ExodusMovement/exodus-hydra.git/issues/838)) ([5b5ec26](https://github.com/ExodusMovement/exodus-hydra.git/commit/5b5ec2694252cc05b74fd1baad100b51822543d6))

## [1.1.0](https://github.com/ExodusMovement/exodus-hydra.git/compare/@exodus/connected-origins@1.0.0...@exodus/connected-origins@1.1.0) (2023-02-02)

### Features

- add connected-origins atoms ([#807](https://github.com/ExodusMovement/exodus-hydra.git/issues/807)) ([21ae9b9](https://github.com/ExodusMovement/exodus-hydra.git/commit/21ae9b9d6f5ec7d33fa48283e267270cfd94dd82))

### Bug Fixes

- update deps and script for connected-origins migration ([#804](https://github.com/ExodusMovement/exodus-hydra.git/issues/804)) ([ee289ec](https://github.com/ExodusMovement/exodus-hydra.git/commit/ee289ec15cea5613ae301cb37873702660117755))
