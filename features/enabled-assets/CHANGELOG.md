# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [10.12.2](https://github.com/ExodusMovement/exodus/compare/@exodus/enabled-assets@10.12.1...@exodus/enabled-assets@10.12.2) (2026-11-23)

### Performance Improvements

- reuse enabled and per-account asset selections across observers ([#49533](https://github.com/ExodusMovement/exodus/issues/49533)) ([c535d56](https://github.com/ExodusMovement/exodus/commit/c535d56c83dfdd4ba8dc1b279b8861f4e12b0bee))

## [10.12.1](https://github.com/ExodusMovement/exodus/compare/@exodus/enabled-assets@10.12.0...@exodus/enabled-assets@10.12.1) (2026-11-18)

### Performance Improvements

- **enabled-assets:** reuse enabled assets object when unchanged ([#49531](https://github.com/ExodusMovement/exodus/issues/49531)) ([1655d16](https://github.com/ExodusMovement/exodus/commit/1655d1631743311eac288487f5cdca46f3356e83))

## [10.12.0](https://github.com/ExodusMovement/exodus/compare/@exodus/enabled-assets@10.11.1...@exodus/enabled-assets@10.12.0) (2026-11-08)

### Features

- **enabled-assets,fiat-balances:** ignore configured wallet accounts ([#48791](https://github.com/ExodusMovement/exodus/issues/48791)) ([8d69151](https://github.com/ExodusMovement/exodus/commit/8d6915133d8f3c58424157dfd644adb2b998c164))

## [10.11.1](https://github.com/ExodusMovement/exodus/compare/@exodus/enabled-assets@10.11.0...@exodus/enabled-assets@10.11.1) (2026-08-19)

### Bug Fixes

- **enabled-assets:** prevent mutation of input array in enable() ([#43910](https://github.com/ExodusMovement/exodus/issues/43910)) ([5c03434](https://github.com/ExodusMovement/exodus/commit/5c03434aaa643ef8d085209ed8695985e46fbe47))

## [10.11.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.10.4...@exodus/enabled-assets@10.11.0) (2025-11-19)

### Features

- feat: update all consumers to use safe strings for error namespaces (#14429)

## [10.10.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.10.3...@exodus/enabled-assets@10.10.4) (2025-09-25)

**Note:** Version bump only for package @exodus/enabled-assets

## [10.10.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.10.2...@exodus/enabled-assets@10.10.3) (2025-08-21)

### Bug Fixes

- fix: add null check for optional nonDustBalanceAssetNamesAtom in auto-enable-assets (#13583)

## [10.10.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.10.1...@exodus/enabled-assets@10.10.2) (2025-07-04)

### Bug Fixes

- fix(EnabledAssets): make onUnlock non-blocking (#12864)

## [10.10.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.10.0...@exodus/enabled-assets@10.10.1) (2025-06-30)

### Bug Fixes

- fix: prevent cumulative amount notifications after wallet restore (#12843)

## [10.10.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.9.3...@exodus/enabled-assets@10.10.0) (2025-06-03)

### Features

- feat: gracefully handle 'isLocked' state in report (#12669)

## [10.9.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.9.2...@exodus/enabled-assets@10.9.3) (2025-05-15)

### Bug Fixes

- fix: cancel enabled-assets flush queue on stop (#12470)

## [10.9.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.9.1...@exodus/enabled-assets@10.9.2) (2025-04-14)

**Note:** Version bump only for package @exodus/enabled-assets

## [10.9.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.9.0...@exodus/enabled-assets@10.9.1) (2025-03-12)

**Note:** Version bump only for package @exodus/enabled-assets

## [10.9.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.8.3...@exodus/enabled-assets@10.9.0) (2025-02-21)

### Features

- feat: make enabled-assets report more readable (#11575)

## [10.8.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.8.2...@exodus/enabled-assets@10.8.3) (2025-02-21)

### Bug Fixes

- fix: skip exporting most reports if wallet doesn't exist (#11553)

## [10.8.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.8.1...@exodus/enabled-assets@10.8.2) (2024-12-07)

**Note:** Version bump only for package @exodus/enabled-assets

## [10.8.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.8.0...@exodus/enabled-assets@10.8.1) (2024-12-06)

### License

- license: re-license under MIT license (#10355)

## [10.8.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.7.1...@exodus/enabled-assets@10.8.0) (2024-10-22)

### Features

- use atoms v9 ([#9651](https://github.com/ExodusMovement/exodus-hydra/issues/9651)) ([524aa61](https://github.com/ExodusMovement/exodus-hydra/commit/524aa61f69c81e6ac00b2f94ea830688a105b3e4))

### Bug Fixes

- auto-enable all disabled default-assets by user when unlocking ([#10110](https://github.com/ExodusMovement/exodus-hydra/issues/10110)) ([0900c0a](https://github.com/ExodusMovement/exodus-hydra/commit/0900c0a62338a8b130362571ed09425e20090737))

## [10.7.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.7.0...@exodus/enabled-assets@10.7.1) (2024-09-14)

**Note:** Version bump only for package @exodus/enabled-assets

## [10.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.6.0...@exodus/enabled-assets@10.7.0) (2024-08-21)

### Features

- **available-assets, enabled-assets:** convert to valid ESM ([#8586](https://github.com/ExodusMovement/exodus-hydra/issues/8586)) ([220188c](https://github.com/ExodusMovement/exodus-hydra/commit/220188cab6712e2ea5a0daff4731cfccde90e75b))

## [10.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.5.2...@exodus/enabled-assets@10.6.0) (2024-08-16)

### Features

- **enabled-assets:** add missing configs ([#8480](https://github.com/ExodusMovement/exodus-hydra/issues/8480)) ([2bf16f9](https://github.com/ExodusMovement/exodus-hydra/commit/2bf16f92f668797e0df7f2080254ba487dd4ee2f))

## [10.5.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.5.1...@exodus/enabled-assets@10.5.2) (2024-07-26)

### Bug Fixes

- mark optional configs as optional and remove unused configs ([#8075](https://github.com/ExodusMovement/exodus-hydra/issues/8075)) ([c1c990d](https://github.com/ExodusMovement/exodus-hydra/commit/c1c990dfcea35874d4bbc8429e97688e17977a9f))

## [10.5.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.5.0...@exodus/enabled-assets@10.5.1) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [10.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.4.1...@exodus/enabled-assets@10.5.0) (2024-07-18)

### Features

- use available assets as default enabled assets if it's not provided by feature config ([#7875](https://github.com/ExodusMovement/exodus-hydra/issues/7875)) ([6a5a800](https://github.com/ExodusMovement/exodus-hydra/commit/6a5a8003320b096a1d3d01fa5cf90e3da5887d22))

## [10.4.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.4.0...@exodus/enabled-assets@10.4.1) (2024-07-18)

**Note:** Version bump only for package @exodus/enabled-assets

## [10.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.3.2...@exodus/enabled-assets@10.4.0) (2024-07-12)

### Features

- **enabled-assets:** adds report node to create safe report ([#7797](https://github.com/ExodusMovement/exodus-hydra/issues/7797)) ([0323329](https://github.com/ExodusMovement/exodus-hydra/commit/03233296807a9369cd1acd3842dcea7b9100be19))

## [10.3.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.3.1...@exodus/enabled-assets@10.3.2) (2024-05-29)

### Bug Fixes

- enable/disable parameter types ([#7187](https://github.com/ExodusMovement/exodus-hydra/issues/7187)) ([746a0cd](https://github.com/ExodusMovement/exodus-hydra/commit/746a0cde04de428242ee2af27a88b0822fb828c5))

## [10.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.3.0...@exodus/enabled-assets@10.3.1) (2024-05-09)

### Bug Fixes

- improve `onUnlock` performance by not awaiting ([#6858](https://github.com/ExodusMovement/exodus-hydra/issues/6858)) ([53e0866](https://github.com/ExodusMovement/exodus-hydra/commit/53e08668d6eb89ab9eb5c04a3d3803b2da3ac97a))

## [10.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.2.0...@exodus/enabled-assets@10.3.0) (2024-04-26)

### Features

- add assets api ([#6540](https://github.com/ExodusMovement/exodus-hydra/issues/6540)) ([aedd287](https://github.com/ExodusMovement/exodus-hydra/commit/aedd28784294c343d8695aee011de96eadb215fb))

## [10.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.1.3...@exodus/enabled-assets@10.2.0) (2024-04-23)

### Features

- type remaining API methods shipped with headless ([#6619](https://github.com/ExodusMovement/exodus-hydra/issues/6619)) ([d1ec08e](https://github.com/ExodusMovement/exodus-hydra/commit/d1ec08e695f0df2c9e63b01169c746ef872fe541))

## [10.1.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.1.2...@exodus/enabled-assets@10.1.3) (2024-04-15)

### Bug Fixes

- fiatOrdersAtom inconsistent value type ([#6403](https://github.com/ExodusMovement/exodus-hydra/issues/6403)) ([1027423](https://github.com/ExodusMovement/exodus-hydra/commit/10274234a6b6183352e6f4d7e23354f1005c1746))
- handling former built-in tokens after migrating to CT ([#6136](https://github.com/ExodusMovement/exodus-hydra/issues/6136)) ([4b32ec8](https://github.com/ExodusMovement/exodus-hydra/commit/4b32ec830552043953b8276560192c1c785ba596))

## [10.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.1.1...@exodus/enabled-assets@10.1.2) (2024-03-08)

### Bug Fixes

- ignore until fiat orders exist ([#6041](https://github.com/ExodusMovement/exodus-hydra/issues/6041)) ([4453d03](https://github.com/ExodusMovement/exodus-hydra/commit/4453d03cc2f3a2089c7974c484b31ac9244199ba))

## [10.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.1.0...@exodus/enabled-assets@10.1.1) (2024-02-26)

### Bug Fixes

- error enabling tokens when not in registry yet ([#5846](https://github.com/ExodusMovement/exodus-hydra/issues/5846)) ([10d6a07](https://github.com/ExodusMovement/exodus-hydra/commit/10d6a07d415f6be87ec1eee35bbf1e170ff879bb))

## [10.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@10.0.0...@exodus/enabled-assets@10.1.0) (2024-02-12)

### Features

- enabled assets for fresh wallets ([#5672](https://github.com/ExodusMovement/exodus-hydra/issues/5672)) ([4af4b49](https://github.com/ExodusMovement/exodus-hydra/commit/4af4b49468784d2491f933bf3bd3439f975166b2))

## [10.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.3.2...@exodus/enabled-assets@10.0.0) (2024-01-29)

### ⚠ BREAKING CHANGES

- ensure enabling base asset (#5549)

### Features

- auto-enable assets for fiat orders ([#5475](https://github.com/ExodusMovement/exodus-hydra/issues/5475)) ([62dcb8e](https://github.com/ExodusMovement/exodus-hydra/commit/62dcb8e9707dfcb4788d74e786388f7433de60fc))

### Bug Fixes

- ensure enabling base asset ([#5549](https://github.com/ExodusMovement/exodus-hydra/issues/5549)) ([b9c9644](https://github.com/ExodusMovement/exodus-hydra/commit/b9c964466d62619344aeef2b5d779b9d6c3baddf))

## [9.3.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.3.1...@exodus/enabled-assets@9.3.2) (2024-01-22)

### Bug Fixes

- alwaysAutoEnable config operator ([#5470](https://github.com/ExodusMovement/exodus-hydra/issues/5470)) ([804c7ff](https://github.com/ExodusMovement/exodus-hydra/commit/804c7ffaf6b2daa8c5c84bbd99a3b69fd7da2f32))

## [9.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.3.0...@exodus/enabled-assets@9.3.1) (2024-01-22)

### Bug Fixes

- conditionally auto enable assets with balances ([#5312](https://github.com/ExodusMovement/exodus-hydra/issues/5312)) ([8bb9b8f](https://github.com/ExodusMovement/exodus-hydra/commit/8bb9b8f5240ed34b8323b73a2cd008ce140e8077))

## [9.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.2.0...@exodus/enabled-assets@9.3.0) (2024-01-16)

### Features

- **enabled-assets:** add analytics plugin ([#5417](https://github.com/ExodusMovement/exodus-hydra/issues/5417)) ([2b19e62](https://github.com/ExodusMovement/exodus-hydra/commit/2b19e62e60f2019c8c7f5959245d5c5271d8c46d))

## [9.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.1.0...@exodus/enabled-assets@9.2.0) (2024-01-15)

### Features

- maybeEnable asset ([#5386](https://github.com/ExodusMovement/exodus-hydra/issues/5386)) ([fe54a9f](https://github.com/ExodusMovement/exodus-hydra/commit/fe54a9f114b7148903b47c9a9d51d647a804d263))

### Bug Fixes

- missing dependencies ([#5322](https://github.com/ExodusMovement/exodus-hydra/issues/5322)) ([01efedc](https://github.com/ExodusMovement/exodus-hydra/commit/01efedc7508fb14925277fdcd388afb721ac3dd1))

## [9.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.0.2...@exodus/enabled-assets@9.1.0) (2024-01-09)

### Features

- add `autoEnableAssetsPlugin` to enabled-assets ([#5272](https://github.com/ExodusMovement/exodus-hydra/issues/5272)) ([92896c4](https://github.com/ExodusMovement/exodus-hydra/commit/92896c47e445c101ed10121614cea43b5b4350b3))

## [9.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.0.1...@exodus/enabled-assets@9.0.2) (2023-12-27)

### Bug Fixes

- dedup enabled assets ([#5185](https://github.com/ExodusMovement/exodus-hydra/issues/5185)) ([f6aa482](https://github.com/ExodusMovement/exodus-hydra/commit/f6aa48200553ea919432d27c0fa185fadbfed27b))
- headless test config ([#4399](https://github.com/ExodusMovement/exodus-hydra/issues/4399)) ([27618df](https://github.com/ExodusMovement/exodus-hydra/commit/27618df282becfb07e25759d7e870c1ce9cc6331))

## [9.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@9.0.0...@exodus/enabled-assets@9.0.1) (2023-09-13)

### Bug Fixes

- enabled-assets-redux ([#4016](https://github.com/ExodusMovement/exodus-hydra/issues/4016)) ([beeaba9](https://github.com/ExodusMovement/exodus-hydra/commit/beeaba910eea56f5745ccebcd4bf3fed0d463b24))

## [9.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@8.1.2...@exodus/enabled-assets@9.0.0) (2023-09-13)

### ⚠ BREAKING CHANGES

- enabled-assets lifecycle plugin (#4008)

### Features

- enabled-assets lifecycle plugin ([#4008](https://github.com/ExodusMovement/exodus-hydra/issues/4008)) ([a68afae](https://github.com/ExodusMovement/exodus-hydra/commit/a68afaec805bdbaf9cb0c1fc602897eec580fdb7))
- more selectors for enabled-assets ([#4014](https://github.com/ExodusMovement/exodus-hydra/issues/4014)) ([f3171b2](https://github.com/ExodusMovement/exodus-hydra/commit/f3171b260f34d7cca7b3fce9dcb4f360ef3272cc))

## [8.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@8.1.1...@exodus/enabled-assets@8.1.2) (2023-08-30)

### Bug Fixes

- mv test utils into **tests** dir ([#3777](https://github.com/ExodusMovement/exodus-hydra/issues/3777)) ([19a7968](https://github.com/ExodusMovement/exodus-hydra/commit/19a7968269611d99f65e91e8578d34b29be47f36))

## [8.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@8.1.0...@exodus/enabled-assets@8.1.1) (2023-08-30)

### Bug Fixes

- prevent atom call with same value ([#3747](https://github.com/ExodusMovement/exodus-hydra/issues/3747)) ([3bc69cf](https://github.com/ExodusMovement/exodus-hydra/commit/3bc69cf881994f893e6d196ba4613b3dab1a2a28))

## [8.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@8.0.0...@exodus/enabled-assets@8.1.0) (2023-08-28)

### Features

- **@exodus/enabled-assets:** add redux module ([#3530](https://github.com/ExodusMovement/exodus-hydra/issues/3530)) ([d500898](https://github.com/ExodusMovement/exodus-hydra/commit/d50089858d69425342106877dc61c4e67ca474f9))

## [8.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@7.1.0...@exodus/enabled-assets@8.0.0) (2023-08-10)

### ⚠ BREAKING CHANGES

- export available-assets atom defs from atoms (#3289)

### Code Refactoring

- export available-assets atom defs from atoms ([#3289](https://github.com/ExodusMovement/exodus-hydra/issues/3289)) ([7d03daf](https://github.com/ExodusMovement/exodus-hydra/commit/7d03daf4f4d67bece73415868fa4ca46f2aecaa9))

## [7.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@7.0.0...@exodus/enabled-assets@7.1.0) (2023-08-04)

### Features

- **enabled-atoms:** add difference atom ([#3165](https://github.com/ExodusMovement/exodus-hydra/issues/3165)) ([c0e4362](https://github.com/ExodusMovement/exodus-hydra/commit/c0e4362d2ce90d8bf787d8f2b386ce595d349463))

## [7.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@6.0.2...@exodus/enabled-assets@7.0.0) (2023-07-24)

### ⚠ BREAKING CHANGES

- enabled assets feature (#2867)

### Features

- enabled assets feature ([#2867](https://github.com/ExodusMovement/exodus-hydra/issues/2867)) ([befedcd](https://github.com/ExodusMovement/exodus-hydra/commit/befedcdaf497013bf8806bae60ba89f370c742c1))

## [6.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@6.0.1...@exodus/enabled-assets@6.0.2) (2023-06-21)

**Note:** Version bump only for package @exodus/enabled-assets

## [6.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@6.0.0...@exodus/enabled-assets@6.0.1) (2023-05-24)

**Note:** Version bump only for package @exodus/enabled-assets

## [6.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@5.0.4...@exodus/enabled-assets@6.0.0) (2023-05-01)

### ⚠ BREAKING CHANGES

- use available assets in enabledAssetAtom (#1430)

### Features

- use available assets in enabledAssetAtom ([#1430](https://github.com/ExodusMovement/exodus-hydra/issues/1430)) ([0d103d3](https://github.com/ExodusMovement/exodus-hydra/commit/0d103d34700eaa40e9256c3bc9831c509ae864e4))

## [5.0.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@5.0.3...@exodus/enabled-assets@5.0.4) (2023-04-24)

**Note:** Version bump only for package @exodus/enabled-assets

## [5.0.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@5.0.2...@exodus/enabled-assets@5.0.3) (2023-02-20)

**Note:** Version bump only for package @exodus/enabled-assets

## [5.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@5.0.1...@exodus/enabled-assets@5.0.2) (2023-02-13)

### Bug Fixes

- check undefined ([#874](https://github.com/ExodusMovement/exodus-hydra/issues/874)) ([f1670a9](https://github.com/ExodusMovement/exodus-hydra/commit/f1670a9449ff246159f51015d7aebdbcbf1926ae))

## [5.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@5.0.0...@exodus/enabled-assets@5.0.1) (2023-02-06)

### Bug Fixes

- **atoms:** remove disabled assets atom that no more needed ([#681](https://github.com/ExodusMovement/exodus-hydra/issues/681)) ([2459a94](https://github.com/ExodusMovement/exodus-hydra/commit/2459a94bf86b7d27a3ca01c383218189917b2e90))

## [5.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@4.0.0...@exodus/enabled-assets@5.0.0) (2023-02-01)

### ⚠ BREAKING CHANGES

- enabled-assets to module/ atoms/ folders and auto-binding config (#801)

### Code Refactoring

- enabled-assets to module/ atoms/ folders and auto-binding config ([#801](https://github.com/ExodusMovement/exodus-hydra/issues/801)) ([24fe279](https://github.com/ExodusMovement/exodus-hydra/commit/24fe279ab1e0aeb4f557e4f5f6e841179cfd8c0e))

## [4.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@2.0.0...@exodus/enabled-assets@4.0.0) (2022-10-03)

### Features

- enabledAssetsAtom ([#265](https://github.com/ExodusMovement/exodus-hydra/issues/265)) ([cb3fe91](https://github.com/ExodusMovement/exodus-hydra/commit/cb3fe91d353945b812e34158872627d24d6f796e))

## [1.0.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@1.0.2...@exodus/enabled-assets@1.0.3) (2022-08-26)

### Bug Fixes

- setAssetsEnabled default param ([#208](https://github.com/ExodusMovement/exodus-hydra/issues/208)) ([29e3a94](https://github.com/ExodusMovement/exodus-hydra/commit/29e3a9418c44e1ee95d582cb54896beaacfbc8ec))

## [1.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/enabled-assets@1.0.0...@exodus/enabled-assets@1.0.2) (2022-08-23)

### Bug Fixes

- enabled-assets ([#140](https://github.com/ExodusMovement/exodus-hydra/issues/140)) ([d2ccc62](https://github.com/ExodusMovement/exodus-hydra/commit/d2ccc62d00b9d719eaff232324ed5aa13b0768d9))
- **enabled-assets:** ignore updates when setAssetsEnabled called with empty array ([#197](https://github.com/ExodusMovement/exodus-hydra/issues/197)) ([d2a04a0](https://github.com/ExodusMovement/exodus-hydra/commit/d2a04a077a401f973fc9ef5bfecc0769061ec2df))
- **enabled-assets:** wasChangedByUser should be available ([#192](https://github.com/ExodusMovement/exodus-hydra/issues/192)) ([afe9dfc](https://github.com/ExodusMovement/exodus-hydra/commit/afe9dfcf55f1792961ec32c9f05b43c3193f071d))
