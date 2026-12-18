# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [10.0.2](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@10.0.1...@exodus/assets-feature@10.0.2) (2026-12-07)

### Performance Improvements

- **assets-feature:** index batch token lookups ([#50855](https://github.com/ExodusMovement/exodus/issues/50855)) ([9e750d3](https://github.com/ExodusMovement/exodus/commit/9e750d394f98986100cbebceec1062eb079f16fa))
- **assets-feature:** reduce combined asset startup work ([#50856](https://github.com/ExodusMovement/exodus/issues/50856)) ([a9b589b](https://github.com/ExodusMovement/exodus/commit/a9b589bee77984fa97249055bfa68b8d4ebb4055))

## [10.0.1](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@10.0.0...@exodus/assets-feature@10.0.1) (2026-12-02)

### Performance Improvements

- **assets-feature:** avoid Reselect wrappers on O(1) asset selectors ([#50491](https://github.com/ExodusMovement/exodus/issues/50491)) ([d64108f](https://github.com/ExodusMovement/exodus/commit/d64108f20b64d5face15d2f26ea432ac2cbcee8e))

## [10.0.0](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.7.2...@exodus/assets-feature@10.0.0) (2026-11-19)

### Features

- **assets-feature:** remove static combined assets ([#48565](https://github.com/ExodusMovement/exodus/issues/48565)) ([2a209a7](https://github.com/ExodusMovement/exodus/commit/2a209a710a5a8ea523194c052879d63354cb1a93))

## [9.7.2](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.7.1...@exodus/assets-feature@9.7.2) (2026-11-18)

### Performance Improvements

- **assets-feature:** index dynamic groups once per token batch ([#49532](https://github.com/ExodusMovement/exodus/issues/49532)) ([bfd6841](https://github.com/ExodusMovement/exodus/commit/bfd684109829445f5d4902a1b85deaff1a7a8dd6))

## [9.7.1](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.7.0...@exodus/assets-feature@9.7.1) (2026-11-10)

**Note:** Version bump only for package @exodus/assets-feature

## [9.7.0](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.6.0...@exodus/assets-feature@9.7.0) (2026-11-06)

### Features

- **assets-feature:** tick only the wallet accounts that monitor a network ([#48644](https://github.com/ExodusMovement/exodus/issues/48644)) ([677c0ce](https://github.com/ExodusMovement/exodus/commit/677c0cef246b6f5a01d77ee00e72815e9c89e512))

## [9.6.0](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.5.0...@exodus/assets-feature@9.6.0) (2026-10-28)

### Features

- **assets-feature:** allow bitcoin testnet and regtest address modes ([#47982](https://github.com/ExodusMovement/exodus/issues/47982)) ([e242c66](https://github.com/ExodusMovement/exodus/commit/e242c6627965e7f1f78a44e1a4538752af16c51b))

## [9.5.0](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.4.0...@exodus/assets-feature@9.5.0) (2026-10-12)

### Features

- **assets:** configure dynamic combined asset overrides ([#46749](https://github.com/ExodusMovement/exodus/issues/46749)) ([582f204](https://github.com/ExodusMovement/exodus/commit/582f20416509431e63b2d5a47160e4ff6a5296d1))

## [9.4.0](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.3.3...@exodus/assets-feature@9.4.0) (2026-10-07)

### Features

- **assets-feature:** add getRuntimeConfig to asset client interface ([#46606](https://github.com/ExodusMovement/exodus/issues/46606)) ([d4e0969](https://github.com/ExodusMovement/exodus/commit/d4e096901d753541928a9e6e8331a25a3765d375))

## [9.3.3](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.3.2...@exodus/assets-feature@9.3.3) (2026-09-11)

### Bug Fixes

- **assets-feature:** exclude testnet assets from dynamic combined assets ([#44957](https://github.com/ExodusMovement/exodus/issues/44957)) ([00c8d84](https://github.com/ExodusMovement/exodus/commit/00c8d849a93e8c5c9537bddf4d6b8707d6e91a32))

## [9.3.2](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.3.1...@exodus/assets-feature@9.3.2) (2026-09-02)

### Bug Fixes

- **assets:** sort testnet variants last in dynamic combined assets ([#44481](https://github.com/ExodusMovement/exodus/issues/44481)) ([d2726b9](https://github.com/ExodusMovement/exodus/commit/d2726b9dc3cba1d440ce0f34d50d26c76848034b))

## [9.3.1](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.3.0...@exodus/assets-feature@9.3.1) (2026-08-26)

### Bug Fixes

- **assets:** accumulate changes in load() before single flush ([#44228](https://github.com/ExodusMovement/exodus/issues/44228)) ([401680e](https://github.com/ExodusMovement/exodus/commit/401680ef721d736a349d54e89b044ec54a469b0c))

## [9.3.0](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.2.6...@exodus/assets-feature@9.3.0) (2026-08-25)

### Features

- **assets:** add dynamic combined assets generation ([#44197](https://github.com/ExodusMovement/exodus/issues/44197)) ([f107abe](https://github.com/ExodusMovement/exodus/commit/f107abece571af407df3b7154518aa689b8c1a04))

## [9.2.6](https://github.com/ExodusMovement/exodus/compare/@exodus/assets-feature@9.2.5...@exodus/assets-feature@9.2.6) (2026-07-30)

### Bug Fixes

- **accounts:** restrict delegated account monitoring ([#42728](https://github.com/ExodusMovement/exodus/issues/42728)) ([d61617f](https://github.com/ExodusMovement/exodus/commit/d61617f04013ffa8ecfa9aaf0ea2be61d76099cd))

## [9.2.5](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.2.4...@exodus/assets-feature@9.2.5) (2026-07-01)

### Performance

- perf(assets-feature): make search-based asset loading non-blocking (#17431)

## [9.2.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.2.3...@exodus/assets-feature@9.2.4) (2026-06-26)

### Bug Fixes

- **assets-feature:** preserve tags in filterBuiltInProps ([#17372](https://github.com/ExodusMovement/exodus-hydra/issues/17372)) ([8435a56](https://github.com/ExodusMovement/exodus-hydra/commit/8435a565b133d84aa9f938b4707d7c14718e70e0))

## [9.2.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.2.2...@exodus/assets-feature@9.2.3) (2026-06-02)

### Features

- **keychain:** expose needed exports at the root ([#16638](https://github.com/ExodusMovement/exodus-hydra/issues/16638)) ([30b1e96](https://github.com/ExodusMovement/exodus-hydra/commit/30b1e9644d476958f8a8c53e36a87dec3d27c7fb)), closes [#16361](https://github.com/ExodusMovement/exodus-hydra/issues/16361) [#16361](https://github.com/ExodusMovement/exodus-hydra/issues/16361)
- **typescript:** enable erasableSyntaxOnly across the monorepo ([#16435](https://github.com/ExodusMovement/exodus-hydra/issues/16435)) ([6055ee5](https://github.com/ExodusMovement/exodus-hydra/commit/6055ee57210c9b9a6a67dc0d7b8821077da121e0))

### Bug Fixes

- restore precise public types in exchange & assets-feature apis ([#16938](https://github.com/ExodusMovement/exodus-hydra/issues/16938)) ([0c767ee](https://github.com/ExodusMovement/exodus-hydra/commit/0c767ee5fd13990f4cf87445b91f599fdf2b753b)), closes [#16940](https://github.com/ExodusMovement/exodus-hydra/issues/16940)

## [9.2.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.2.1...@exodus/assets-feature@9.2.2) (2026-04-22)

### Bug Fixes

- fix(assets-feature): clear subscribers on stop to prevent stale unsubscribes (#15814)

## [9.2.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.2.0...@exodus/assets-feature@9.2.1) (2026-04-16)

**Note:** Version bump only for package @exodus/assets-feature

## [9.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.1.0...@exodus/assets-feature@9.2.0) (2026-04-15)

### Features

- feat(assets-feature): add searchBasedAssetLoaderPlugin (#16016)

## [9.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.0.1...@exodus/assets-feature@9.1.0) (2026-04-14)

### Features

- feat(assets): add tags parameter to searchTokens (#15984)

### Bug Fixes

- fix: add protection from malformed remote asset config during startup (#15650)

## [9.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@9.0.0...@exodus/assets-feature@9.0.1) (2026-02-20)

### Bug Fixes

- fix(assets-feature): skip gap limit scanning for freshly created wallets (#15311)

## [9.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.8.0...@exodus/assets-feature@9.0.0) (2026-02-16)

### Features

- **assets-feature:** add remote config support for asset initialization ([#15016](https://github.com/ExodusMovement/exodus-hydra/issues/15016)) ([15c5857](https://github.com/ExodusMovement/exodus-hydra/commit/15c5857a5e8229c7f25fad4b532718791a503d84))
- **assets-feature:** call start on plugin startup ([#15042](https://github.com/ExodusMovement/exodus-hydra/issues/15042)) ([81759e5](https://github.com/ExodusMovement/exodus-hydra/commit/81759e5640c57100a343448a0104f90ce558fa6b))

## [8.8.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.7.1...@exodus/assets-feature@8.8.0) (2026-01-21)

### Features

- feat: filter out combined assets without members (#14961)

### Bug Fixes

- fix: consistenly handle storeIcons errors (#14556)

## [8.7.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.7.1...@exodus/assets-feature@8.7.2) (2025-12-04)

### Bug Fixes

- fix: consistenly handle storeIcons errors (#14556)

## [8.7.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.7.0...@exodus/assets-feature@8.7.1) (2025-10-03)

### Bug Fixes

- fix: loading custom tokens when base asset doesn't exist (#13998)

## [8.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.6.0...@exodus/assets-feature@8.7.0) (2025-09-24)

### Features

- feat: filter out invalid custom token names in addRemoteTokens (#13839)

## [8.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.5.0...@exodus/assets-feature@8.6.0) (2025-09-19)

### Features

- feat: batch addRemoteTokens requests by 50 (#13858)

## [8.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.4.0...@exodus/assets-feature@8.5.0) (2025-09-18)

### Features

- feat: support passing lifecycleStatus in addRemoteTokens (#13844)

## [8.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.3.0...@exodus/assets-feature@8.4.0) (2025-08-18)

### Features

- feat: multisigDataIndex in address-provider (#13331)

## [8.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.2.0...@exodus/assets-feature@8.3.0) (2025-08-11)

### Features

- feat(assets-feature): filter invalid fetched tokens (#13532)

- feat(assets-feature): paginate fetch tokens call (#13533)

## [8.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.1.3...@exodus/assets-feature@8.2.0) (2025-08-07)

### Features

- feat(assets-feature): add fetch tokens method (#13362)

## [8.1.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.1.2...@exodus/assets-feature@8.1.3) (2025-07-02)

### Bug Fixes

- fix: remove gradientCoords (#13023)

## [8.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.1.1...@exodus/assets-feature@8.1.2) (2025-05-30)

**Note:** Version bump only for package @exodus/assets-feature

## [8.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.1.0...@exodus/assets-feature@8.1.1) (2025-05-20)

### Bug Fixes

- fix: do not remove demoted token with unchanged name (#12588)

## [8.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@8.0.0...@exodus/assets-feature@8.1.0) (2025-05-19)

### Features

- feat: add support for filtering invalid token names (#12443)

### Bug Fixes

- fix: asset storage race condition (#12577)

## [8.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.4.1...@exodus/assets-feature@8.0.0) (2025-05-19)

### ⚠ BREAKING CHANGES

- createMultiAddressModeSelector not fallback to bitcoin (#12569)

### Bug Fixes

- fix!: createMultiAddressModeSelector not fallback to bitcoin (#12569)

## [7.4.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.4.0...@exodus/assets-feature@7.4.1) (2025-05-15)

### Bug Fixes

- fix: stop assets-feature monitor on stop (#12460)

## [7.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.3.0...@exodus/assets-feature@7.4.0) (2025-04-17)

### Features

- feat: validate tokens using asset-schema-validation (#12011)

## [7.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.2.2...@exodus/assets-feature@7.3.0) (2025-04-16)

### Features

- feat: support updating combined asset members (#12019)

## [7.2.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.2.1...@exodus/assets-feature@7.2.2) (2025-04-14)

### Bug Fixes

- fix: provide pageNumber and pageSize to searchTokens (#12006)

## [7.2.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.2.0...@exodus/assets-feature@7.2.1) (2025-04-02)

### Bug Fixes

- fix: provide lifecycleStatus when loading icons (#11931)

## [7.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.1.0...@exodus/assets-feature@7.2.0) (2025-04-01)

### Features

- feat: stop exporting report definitions (#11900)

## [7.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.0.3...@exodus/assets-feature@7.1.0) (2025-04-01)

### Features

- feat: implement assetsModule.getIcon method (#11905)

## [7.0.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.0.2...@exodus/assets-feature@7.0.3) (2025-03-28)

### Bug Fixes

- fix: `asset.info` updates (#11902)

## [7.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.0.1...@exodus/assets-feature@7.0.2) (2025-02-21)

### Bug Fixes

- fix: skip exporting most reports if wallet doesn't exist (#11553)

## [7.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@7.0.0...@exodus/assets-feature@7.0.1) (2025-02-18)

### Bug Fixes

- fix: 'assets' and 'assets-add' race condition (#11521)

## [7.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@6.1.0...@exodus/assets-feature@7.0.0) (2025-02-17)

### ⚠ BREAKING CHANGES

- make ACI fields private (#11460)

### Features

- feat: assets-feature report (#11496)

- refactor!: make ACI fields private (#11460)

## [6.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@6.0.4...@exodus/assets-feature@6.1.0) (2025-02-10)

### Features

- feat: add legacyAddressMode and taprootAddressMode selector types (#11399)

## [6.0.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@6.0.3...@exodus/assets-feature@6.0.4) (2025-01-17)

### Performance

- perf: assets feature fusion setting (#11124)

## [6.0.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@6.0.2...@exodus/assets-feature@6.0.3) (2025-01-10)

### Bug Fixes

- fix(assets-feature): export TokenStatus type (#11060)

## [6.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@6.0.1...@exodus/assets-feature@6.0.2) (2025-01-07)

**Note:** Version bump only for package @exodus/assets-feature

## [6.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@6.0.0...@exodus/assets-feature@6.0.1) (2025-01-02)

**Note:** Version bump only for package @exodus/assets-feature

## [6.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.14.0...@exodus/assets-feature@6.0.0) (2024-12-26)

### ⚠ BREAKING CHANGES

- **assets-feature:** forward configs from feature (#10825)

### Features

- feat(assets-feature)!: forward configs from feature (#10825)

- feat: bitcoin as default multiple address mode (#10930)

### License

- license: re-license under MIT license (#10580)

## [5.14.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.14.0...@exodus/assets-feature@5.14.1) (2024-11-25)

### License

- license: re-license under MIT license (#10580)

## [5.14.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.13.1...@exodus/assets-feature@5.14.0) (2024-10-08)

### Features

- **asset-preferences:** handle monero muliple addresses ([#9701](https://github.com/ExodusMovement/exodus-hydra/issues/9701)) ([ec357ed](https://github.com/ExodusMovement/exodus-hydra/commit/ec357ed626015f86289e5a2018f34565521f2c77))

### Bug Fixes

- **assets-feature:** export missing type ([#9508](https://github.com/ExodusMovement/exodus-hydra/issues/9508)) ([6b7b28e](https://github.com/ExodusMovement/exodus-hydra/commit/6b7b28e7d1bb06c14278e3f06f34a914fac7d8b7))

## [5.13.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.13.0...@exodus/assets-feature@5.13.1) (2024-10-02)

### Bug Fixes

- **asset-preferences:** fusion atom write ([#9692](https://github.com/ExodusMovement/exodus-hydra/issues/9692)) ([304dc06](https://github.com/ExodusMovement/exodus-hydra/commit/304dc063e34f0cccd60a2a66455a841a1e5b6c57))

## [5.13.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.12.0...@exodus/assets-feature@5.13.0) (2024-10-02)

### Features

- **asset-preferences:** add syncable bitcoin preferences ([#9652](https://github.com/ExodusMovement/exodus-hydra/issues/9652)) ([14dad30](https://github.com/ExodusMovement/exodus-hydra/commit/14dad306e1fdbbec0095737aafe37bd9573d426a))
- use atoms v9 ([#9651](https://github.com/ExodusMovement/exodus-hydra/issues/9651)) ([524aa61](https://github.com/ExodusMovement/exodus-hydra/commit/524aa61f69c81e6ac00b2f94ea830688a105b3e4))

## [5.12.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.11.3...@exodus/assets-feature@5.12.0) (2024-09-24)

### Features

- allow returning highest unused indexes ([#9498](https://github.com/ExodusMovement/exodus-hydra/issues/9498)) ([df90160](https://github.com/ExodusMovement/exodus-hydra/commit/df90160623e62d1118ed11b887173966d8924350))

## [5.11.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.11.2...@exodus/assets-feature@5.11.3) (2024-09-09)

**Note:** Version bump only for package @exodus/assets-feature

## [5.11.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.11.1...@exodus/assets-feature@5.11.2) (2024-09-05)

### Bug Fixes

- addRemoteTokens can add builtIn token as CT ([#8879](https://github.com/ExodusMovement/exodus-hydra/issues/8879)) ([2597011](https://github.com/ExodusMovement/exodus-hydra/commit/2597011ed1cd88755d174953e90afe467ecaa689))

## [5.11.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.11.0...@exodus/assets-feature@5.11.1) (2024-08-26)

### Bug Fixes

- conditional customTokensMonitor creation ([#8269](https://github.com/ExodusMovement/exodus-hydra/issues/8269)) ([622bca7](https://github.com/ExodusMovement/exodus-hydra/commit/622bca7ae230ae302e9589ac00f3f7c8d5809a79))

## [5.11.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.10.1...@exodus/assets-feature@5.11.0) (2024-08-20)

### Features

- convert assets-feature to valid esm (but not tests yet) ([#8561](https://github.com/ExodusMovement/exodus-hydra/issues/8561)) ([baed660](https://github.com/ExodusMovement/exodus-hydra/commit/baed660ce12e499d762f405cb386c5811da30a4e))

## [5.10.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.10.0...@exodus/assets-feature@5.10.1) (2024-08-16)

**Note:** Version bump only for package @exodus/assets-feature

## [5.10.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.9.0...@exodus/assets-feature@5.10.0) (2024-08-07)

### Features

- accept and expose `createLogger` dependency ([#8128](https://github.com/ExodusMovement/exodus-hydra/issues/8128)) ([41237a1](https://github.com/ExodusMovement/exodus-hydra/commit/41237a15e6730661df5a8d3ec50169c56eec9602))

## [5.9.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.8.3...@exodus/assets-feature@5.9.0) (2024-08-01)

### Features

- make assetsModule storage optional ([#8025](https://github.com/ExodusMovement/exodus-hydra/issues/8025)) ([42382f8](https://github.com/ExodusMovement/exodus-hydra/commit/42382f8151d44064dc3bedb7b84c94f5449be770))

## [5.8.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.8.2...@exodus/assets-feature@5.8.3) (2024-07-26)

### Bug Fixes

- mark optional configs as optional and remove unused configs ([#8075](https://github.com/ExodusMovement/exodus-hydra/issues/8075)) ([c1c990d](https://github.com/ExodusMovement/exodus-hydra/commit/c1c990dfcea35874d4bbc8429e97688e17977a9f))

## [5.8.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.8.1...@exodus/assets-feature@5.8.2) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [5.8.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.8.0...@exodus/assets-feature@5.8.1) (2024-07-18)

**Note:** Version bump only for package @exodus/assets-feature

## [5.8.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.7.0...@exodus/assets-feature@5.8.0) (2024-07-16)

### Features

- add getExtendedPublicKey method to AssetsClientInterface ([#7869](https://github.com/ExodusMovement/exodus-hydra/issues/7869)) ([ebcd705](https://github.com/ExodusMovement/exodus-hydra/commit/ebcd7050a0197a58808f105886ddedcbfceae36b))

## [5.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.6.2...@exodus/assets-feature@5.7.0) (2024-07-11)

### Features

- bump @exodus/assets ([#7705](https://github.com/ExodusMovement/exodus-hydra/issues/7705)) ([285061e](https://github.com/ExodusMovement/exodus-hydra/commit/285061e736253c92311649bcb337c39f233e3fe3))

## [5.6.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.6.1...@exodus/assets-feature@5.6.2) (2024-07-09)

### Bug Fixes

- only validate fetched tokens ([#7727](https://github.com/ExodusMovement/exodus-hydra/issues/7727)) ([d4c79ac](https://github.com/ExodusMovement/exodus-hydra/commit/d4c79ac8554cdc89caa3b214c882e8736b875e3f))

## [5.6.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.6.0...@exodus/assets-feature@5.6.1) (2024-07-02)

**Note:** Version bump only for package @exodus/assets-feature

## [5.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.5.0...@exodus/assets-feature@5.6.0) (2024-06-17)

### Features

- type declarations for redux definitions ([#7392](https://github.com/ExodusMovement/exodus-hydra/issues/7392)) ([b470c4d](https://github.com/ExodusMovement/exodus-hydra/commit/b470c4dab62e48c201b19481785ba47d45c87f6d))

## [5.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.4.0...@exodus/assets-feature@5.5.0) (2024-06-13)

### Features

- allow specifying multiAddressMode per compatibility mode via config ([#7360](https://github.com/ExodusMovement/exodus-hydra/issues/7360)) ([2d4fb51](https://github.com/ExodusMovement/exodus-hydra/commit/2d4fb5173e239f238e0a5ab2ffb14ae31b77783e))

## [5.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.3.1...@exodus/assets-feature@5.4.0) (2024-05-28)

### Features

- add getAssetConfig ([#7153](https://github.com/ExodusMovement/exodus-hydra/issues/7153)) ([62e622b](https://github.com/ExodusMovement/exodus-hydra/commit/62e622b801ac20dd96b9a03184949d1fa2b0db45))

### Bug Fixes

- default purpose is asset-source speicfic ([#6903](https://github.com/ExodusMovement/exodus-hydra/issues/6903)) ([92999be](https://github.com/ExodusMovement/exodus-hydra/commit/92999be05017fe8da3396cae966f409a4e39dbca))

## [5.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.3.0...@exodus/assets-feature@5.3.1) (2024-05-02)

### Bug Fixes

- pass wallet account name instead of instance ([#6784](https://github.com/ExodusMovement/exodus-hydra/issues/6784)) ([2f2c964](https://github.com/ExodusMovement/exodus-hydra/commit/2f2c964118b0c955c49b694280c14ec932a7f283))

## [5.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.2.0...@exodus/assets-feature@5.3.0) (2024-04-26)

### Features

- add types for asset api ([#6696](https://github.com/ExodusMovement/exodus-hydra/issues/6696)) ([a50d9d5](https://github.com/ExodusMovement/exodus-hydra/commit/a50d9d5c3d11e14dde2a412826aa0e01952f42bd))

## [5.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.1.0...@exodus/assets-feature@5.2.0) (2024-04-26)

### Features

- add assets api ([#6540](https://github.com/ExodusMovement/exodus-hydra/issues/6540)) ([aedd287](https://github.com/ExodusMovement/exodus-hydra/commit/aedd28784294c343d8695aee011de96eadb215fb))

## [5.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@5.0.0...@exodus/assets-feature@5.1.0) (2024-04-23)

### Features

- type remaining API methods shipped with headless ([#6619](https://github.com/ExodusMovement/exodus-hydra/issues/6619)) ([d1ec08e](https://github.com/ExodusMovement/exodus-hydra/commit/d1ec08e695f0df2c9e63b01169c746ef872fe541))

## [5.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@4.1.2...@exodus/assets-feature@5.0.0) (2024-03-11)

### ⚠ BREAKING CHANGES

- get public key from `publicKeyProvider` (#5924)

### Code Refactoring

- get public key from `publicKeyProvider` ([#5924](https://github.com/ExodusMovement/exodus-hydra/issues/5924)) ([5f656cf](https://github.com/ExodusMovement/exodus-hydra/commit/5f656cf41503ff59e98dc0259b0e76b30c94a5e2))

## [4.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@4.1.1...@exodus/assets-feature@4.1.2) (2024-02-20)

### Bug Fixes

- make sure the check does not throw ([#5070](https://github.com/ExodusMovement/exodus-hydra/issues/5070)) ([b145ecc](https://github.com/ExodusMovement/exodus-hydra/commit/b145ecce8d5e2720edc9f422b913268e5f5b8364))
- native tokens auto-disabling when already in registry ([#5736](https://github.com/ExodusMovement/exodus-hydra/issues/5736)) ([feb9e8c](https://github.com/ExodusMovement/exodus-hydra/commit/feb9e8cf79f43f5be3987108bb2bc307c3648365))

## [4.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@4.1.0...@exodus/assets-feature@4.1.1) (2024-01-19)

### Bug Fixes

- merge mem ([#5448](https://github.com/ExodusMovement/exodus-hydra/issues/5448)) ([a6fb606](https://github.com/ExodusMovement/exodus-hydra/commit/a6fb6065bdabf0b9ebf0a678c5e748198f2dd100))
- remove duplicated analytics plugin ([#5442](https://github.com/ExodusMovement/exodus-hydra/issues/5442)) ([e453417](https://github.com/ExodusMovement/exodus-hydra/commit/e453417ee9f11574655031d91f060bff86bd0894))

## [4.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@4.0.2...@exodus/assets-feature@4.1.0) (2024-01-12)

### Features

- **enabled-assets:** analytics plugin ([#5377](https://github.com/ExodusMovement/exodus-hydra/issues/5377)) ([36a8c4f](https://github.com/ExodusMovement/exodus-hydra/commit/36a8c4f748d038e35b74f6c805d033048e1d919e))

## [4.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@4.0.1...@exodus/assets-feature@4.0.2) (2024-01-11)

### Bug Fixes

- don't use monitor for unsupported asset ([#5315](https://github.com/ExodusMovement/exodus-hydra/issues/5315)) ([6432c86](https://github.com/ExodusMovement/exodus-hydra/commit/6432c863e5547ba1a74d730082a9e2e450729d0d))
- missing dependencies ([#5322](https://github.com/ExodusMovement/exodus-hydra/issues/5322)) ([01efedc](https://github.com/ExodusMovement/exodus-hydra/commit/01efedc7508fb14925277fdcd388afb721ac3dd1))

## [4.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@4.0.0...@exodus/assets-feature@4.0.1) (2023-12-13)

- refactor: cache CTR request failures (https://github.com/ExodusMovement/exodus-hydra/pull/4975)

## [4.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.8.0...@exodus/assets-feature@4.0.0) (2023-11-23)

### ⚠ BREAKING CHANGES

- remove legacy asset events (#4826)

### Features

- remove legacy asset events ([#4826](https://github.com/ExodusMovement/exodus-hydra/issues/4826)) ([6f27e5f](https://github.com/ExodusMovement/exodus-hydra/commit/6f27e5fa2294cb82db2651069eba4964b37f8e5e))

## [3.8.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.7.0...@exodus/assets-feature@3.8.0) (2023-11-21)

### Features

- assets atom ([#4109](https://github.com/ExodusMovement/exodus-hydra/issues/4109)) ([d08880d](https://github.com/ExodusMovement/exodus-hydra/commit/d08880d8fe6f2f596cb01b955787de07f2a0747e))

## [3.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.6.0...@exodus/assets-feature@3.7.0) (2023-10-25)

### Features

- **assets-feature:** start custom tokens monitor on unlock ([#4562](https://github.com/ExodusMovement/exodus-hydra/issues/4562)) ([adcd284](https://github.com/ExodusMovement/exodus-hydra/commit/adcd2849d7ed383ebe494b123a20e60ae4e89d58))

## [3.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.5.0...@exodus/assets-feature@3.6.0) (2023-10-20)

### Features

- handle builtIn tokens in search ([#4469](https://github.com/ExodusMovement/exodus-hydra/issues/4469)) ([fce5b61](https://github.com/ExodusMovement/exodus-hydra/commit/fce5b615d39e0d612f4b51e43a8fab1fa004e4e7))

## [3.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.4.0...@exodus/assets-feature@3.5.0) (2023-10-17)

### Features

- clear assets feature in plugin ([#4444](https://github.com/ExodusMovement/exodus-hydra/issues/4444)) ([ac5442d](https://github.com/ExodusMovement/exodus-hydra/commit/ac5442d30ead24260f10f336497fbc745ff66e17))

### Bug Fixes

- headless test config ([#4399](https://github.com/ExodusMovement/exodus-hydra/issues/4399)) ([27618df](https://github.com/ExodusMovement/exodus-hydra/commit/27618df282becfb07e25759d7e870c1ce9cc6331))

## [3.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.3.0...@exodus/assets-feature@3.4.0) (2023-10-06)

### Features

- support search on multiple networks ([#4367](https://github.com/ExodusMovement/exodus-hydra/issues/4367)) ([17c5408](https://github.com/ExodusMovement/exodus-hydra/commit/17c5408b6df99b8f9a516bc9c93517aa1f842a13))

## [3.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.2.0...@exodus/assets-feature@3.3.0) (2023-10-05)

### Features

- use transaction signer ([#3751](https://github.com/ExodusMovement/exodus-hydra/issues/3751)) ([0e60e89](https://github.com/ExodusMovement/exodus-hydra/commit/0e60e8963a799435c5528f596447813b9e012ead))

## [3.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.1.2...@exodus/assets-feature@3.2.0) (2023-10-03)

### Features

- enhance ACI with features from mobile ([#4299](https://github.com/ExodusMovement/exodus-hydra/issues/4299)) ([dcdf2ea](https://github.com/ExodusMovement/exodus-hydra/commit/dcdf2eadd85104460d31837b9300728a85c1c0b8))

### Bug Fixes

- only search supported networks by default ([#4241](https://github.com/ExodusMovement/exodus-hydra/issues/4241)) ([17d2f86](https://github.com/ExodusMovement/exodus-hydra/commit/17d2f8681016c7d260d8905f2d5d8271815486f1))

## [3.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.1.1...@exodus/assets-feature@3.1.2) (2023-09-28)

### Bug Fixes

- factory does not pass all parameters to module ([#4264](https://github.com/ExodusMovement/exodus-hydra/issues/4264)) ([9267fdd](https://github.com/ExodusMovement/exodus-hydra/commit/9267fddeb6e0e53ba519273c6c7d48fb2d574305))

## [3.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.1.0...@exodus/assets-feature@3.1.1) (2023-09-20)

### Bug Fixes

- not all assets have api.hasFeature ([#4161](https://github.com/ExodusMovement/exodus-hydra/issues/4161)) ([1b60147](https://github.com/ExodusMovement/exodus-hydra/commit/1b601478423b7d288593809f1046649dd3b265c6))

## [3.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@3.0.0...@exodus/assets-feature@3.1.0) (2023-09-20)

### Features

- add custom tokens monitor ([#4150](https://github.com/ExodusMovement/exodus-hydra/issues/4150)) ([f9d8bee](https://github.com/ExodusMovement/exodus-hydra/commit/f9d8bee4b0aecdf8c04bb03b960316ce64e24b91))
- support external asset registry ([#4138](https://github.com/ExodusMovement/exodus-hydra/issues/4138)) ([3100890](https://github.com/ExodusMovement/exodus-hydra/commit/3100890ed264cf670cad1c76290067f58bf8cd62))

### Bug Fixes

- ensure tokens have display properties ([#4149](https://github.com/ExodusMovement/exodus-hydra/issues/4149)) ([4f39d42](https://github.com/ExodusMovement/exodus-hydra/commit/4f39d42b7446b89638791d1c01af1fe035898b2d))
- minor custom token bugs ([#13202](https://github.com/ExodusMovement/exodus-hydra/issues/13202)) ([876214a](https://github.com/ExodusMovement/exodus-hydra/commit/876214a8e04e4fb84b729cabd804b4345f03a51d))

## [3.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@2.0.2...@exodus/assets-feature@3.0.0) (2023-09-19)

### ⚠ BREAKING CHANGES

- emit defaultAccountStates from assets-load (#4072)

### Features

- emit defaultAccountStates from assets-load ([#4072](https://github.com/ExodusMovement/exodus-hydra/issues/4072)) ([1b3887a](https://github.com/ExodusMovement/exodus-hydra/commit/1b3887ab0d10c14ee90622121bf2fa6847f53b17))

### Bug Fixes

- update assets module ([#4123](https://github.com/ExodusMovement/exodus-hydra/issues/4123)) ([8f1cd56](https://github.com/ExodusMovement/exodus-hydra/commit/8f1cd56d774336e389cf932944755c4670356dcc))

## [2.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@2.0.1...@exodus/assets-feature@2.0.2) (2023-09-14)

### Bug Fixes

- multi account getAsset tolerance ([#4055](https://github.com/ExodusMovement/exodus-hydra/issues/4055)) ([39aa8d6](https://github.com/ExodusMovement/exodus-hydra/commit/39aa8d66f0e373ae710d41b3735a1395b5d8a793))

## [2.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@2.0.0...@exodus/assets-feature@2.0.1) (2023-09-14)

### Bug Fixes

- **assets-feature:** remove storage namespace ([#4041](https://github.com/ExodusMovement/exodus-hydra/issues/4041)) ([b949ea2](https://github.com/ExodusMovement/exodus-hydra/commit/b949ea2f43625dd603985ee6e01219b2a1f599c3))

## [2.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.7.2...@exodus/assets-feature@2.0.0) (2023-09-13)

### ⚠ BREAKING CHANGES

- **assets-feature:** storage and validate adapters (#4032)

### Features

- **assets-feature:** storage and validate adapters ([#4032](https://github.com/ExodusMovement/exodus-hydra/issues/4032)) ([390ef9b](https://github.com/ExodusMovement/exodus-hydra/commit/390ef9bcf9ca17b735544220be2a286b124db184))

## [1.7.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.7.1...@exodus/assets-feature@1.7.2) (2023-09-11)

**Note:** Version bump only for package @exodus/assets-feature

## [1.7.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.7.0...@exodus/assets-feature@1.7.1) (2023-09-11)

### Bug Fixes

- **assets-feature:** move dev dependencies ([#3950](https://github.com/ExodusMovement/exodus-hydra/issues/3950)) ([8e0ac46](https://github.com/ExodusMovement/exodus-hydra/commit/8e0ac46e7da1c25bdda398eddb5c8da5ea2bc55e))

## [1.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.6.0...@exodus/assets-feature@1.7.0) (2023-09-11)

### Features

- Ability to remotely make Custom Tokens active ([#4163](https://github.com/ExodusMovement/exodus-hydra/issues/4163)) ([3e73d36](https://github.com/ExodusMovement/exodus-hydra/commit/3e73d3624df152a76e3b5aa00a800b6bb12669cf))
- ADA custom-token support ([#3195](https://github.com/ExodusMovement/exodus-hydra/issues/3195)) ([bbccbab](https://github.com/ExodusMovement/exodus-hydra/commit/bbccbabacccc350d0a5df9ae120bc4ffe17b1709))
- ADA unlock collateral & reserve messaging ([#4007](https://github.com/ExodusMovement/exodus-hydra/issues/4007)) ([7af0fce](https://github.com/ExodusMovement/exodus-hydra/commit/7af0fcec46da94b1f0033552499378ad5f1755e9))
- add #/assets module ([#14](https://github.com/ExodusMovement/exodus-hydra/issues/14)) ([8461cf2](https://github.com/ExodusMovement/exodus-hydra/commit/8461cf22d50ab63a9e695254811784a3963a1888))
- add ALGO asset ([#955](https://github.com/ExodusMovement/exodus-hydra/issues/955)) ([ca48030](https://github.com/ExodusMovement/exodus-hydra/commit/ca48030213d86f97cd653cce70069778a8509e34))
- add ALGO tokens ([#1071](https://github.com/ExodusMovement/exodus-hydra/issues/1071)) ([1040e12](https://github.com/ExodusMovement/exodus-hydra/commit/1040e12d329a1be2124a97304f153c118e4ad443))
- add arbitrum one and arbitrum nova ([#3540](https://github.com/ExodusMovement/exodus-hydra/issues/3540)) ([86dc056](https://github.com/ExodusMovement/exodus-hydra/commit/86dc056a023554aa91cc01de0a479fe1e3143ec6))
- add arbitrum token bundle ([#3828](https://github.com/ExodusMovement/exodus-hydra/issues/3828)) ([fbb40e7](https://github.com/ExodusMovement/exodus-hydra/commit/fbb40e7460401f47125408e782987ba464eef012))
- add asset features directly to asset.api ([#5032](https://github.com/ExodusMovement/exodus-hydra/issues/5032)) ([5c65efd](https://github.com/ExodusMovement/exodus-hydra/commit/5c65efd3d29c223f44bfec41149ae36915543414))
- add assets module definition ([#3931](https://github.com/ExodusMovement/exodus-hydra/issues/3931)) ([3157f44](https://github.com/ExodusMovement/exodus-hydra/commit/3157f44de260fa4c2c48dda311f907c114b07088))
- add assetsModule.getAsset(s) ([#717](https://github.com/ExodusMovement/exodus-hydra/issues/717)) ([d662a7c](https://github.com/ExodusMovement/exodus-hydra/commit/d662a7ce079a60926cac368bfe11a43fdfb26679))
- Add AURORA Send/Receive ([#4403](https://github.com/ExodusMovement/exodus-hydra/issues/4403)) ([a654287](https://github.com/ExodusMovement/exodus-hydra/commit/a6542875e8cd186e18ac0be7247608a9de3971b9))
- add balance chart selectors ([#235](https://github.com/ExodusMovement/exodus-hydra/issues/235)) ([8f50bcd](https://github.com/ExodusMovement/exodus-hydra/commit/8f50bcd798a1d15938910c59d4dfaf1af428aab1))
- Add BASE Send/Receive ([#4529](https://github.com/ExodusMovement/exodus-hydra/issues/4529)) ([df7ad5a](https://github.com/ExodusMovement/exodus-hydra/commit/df7ad5aa29fede922c237cfbf9c9ed93e7660681))
- add basemainnet to defaultEnabledAssetsList ([#4865](https://github.com/ExodusMovement/exodus-hydra/issues/4865)) ([107ae2f](https://github.com/ExodusMovement/exodus-hydra/commit/107ae2f4077013ad1ac8741a07034ba94898684f))
- add basic ethereum api with eth shared monitor ([#662](https://github.com/ExodusMovement/exodus-hydra/issues/662)) ([765d7c6](https://github.com/ExodusMovement/exodus-hydra/commit/765d7c68c827f8b7ed6c38853f76101a950e2d06)), closes [#698](https://github.com/ExodusMovement/exodus-hydra/issues/698)
- add basic FTM support in ExoDEX ([#2319](https://github.com/ExodusMovement/exodus-hydra/issues/2319)) ([a0c7fc2](https://github.com/ExodusMovement/exodus-hydra/commit/a0c7fc2ce05b8ad4d06bd8512ffc70cfd63ead92))
- add custom token icon support ([#886](https://github.com/ExodusMovement/exodus-hydra/issues/886)) ([a030abe](https://github.com/ExodusMovement/exodus-hydra/commit/a030abe04b6d63a9277bff77c1cdcd3044714471))
- add custom token metadata ([#423](https://github.com/ExodusMovement/exodus-hydra/issues/423)) ([60e2ab5](https://github.com/ExodusMovement/exodus-hydra/commit/60e2ab5e6b017c1a056a6aca4055c4d3a2814fbb))
- add custom tokens support for arbitrum ([#3770](https://github.com/ExodusMovement/exodus-hydra/issues/3770)) ([b4c8ba9](https://github.com/ExodusMovement/exodus-hydra/commit/b4c8ba9442d771dd22aed731604b47c8dffd0cf4))
- add eth built-in assets to state ([#677](https://github.com/ExodusMovement/exodus-hydra/issues/677)) ([e799136](https://github.com/ExodusMovement/exodus-hydra/commit/e799136b1049d0703ed0d9207a708ba3fc9808ba))
- add ETH fee selectors ([#682](https://github.com/ExodusMovement/exodus-hydra/issues/682)) ([eadcc3b](https://github.com/ExodusMovement/exodus-hydra/commit/eadcc3b543e002b02f88d51cb4e701dcb92e9bb4))
- add ETH send support ([#697](https://github.com/ExodusMovement/exodus-hydra/issues/697)) ([df323c8](https://github.com/ExodusMovement/exodus-hydra/commit/df323c862feda9a3a8b6c3400d65257885fefdc9))
- add getEstimatedGas, getGasPrice and getNonce eth deps ([#873](https://github.com/ExodusMovement/exodus-hydra/issues/873)) ([d05bd25](https://github.com/ExodusMovement/exodus-hydra/commit/d05bd257be09cb37b98def32438f6df2ae961905))
- add getFee() for algorand ([#3054](https://github.com/ExodusMovement/exodus-hydra/issues/3054)) ([50b714f](https://github.com/ExodusMovement/exodus-hydra/commit/50b714f08ef47f1f3dba2ce54188845a578518e3))
- add nile build ([#1336](https://github.com/ExodusMovement/exodus-hydra/issues/1336)) ([883be80](https://github.com/ExodusMovement/exodus-hydra/commit/883be806a1021dfaf95dd7075dd6e4cd521f2751))
- add optimism custom token support ([#4062](https://github.com/ExodusMovement/exodus-hydra/issues/4062)) ([81885d0](https://github.com/ExodusMovement/exodus-hydra/commit/81885d0911a05a74c24abc6e2570008320608521))
- add optimism support ([#4027](https://github.com/ExodusMovement/exodus-hydra/issues/4027)) ([8f7fe92](https://github.com/ExodusMovement/exodus-hydra/commit/8f7fe92758bfd3bf6cebbec0fe3ac9baa372aff3))
- add optimism token bundle ([#4197](https://github.com/ExodusMovement/exodus-hydra/issues/4197)) ([b366ee1](https://github.com/ExodusMovement/exodus-hydra/commit/b366ee15e6283a80205be09c8d5a2ebfbc959c79))
- add rates monitor ([#50](https://github.com/ExodusMovement/exodus-hydra/issues/50)) ([5f0a760](https://github.com/ExodusMovement/exodus-hydra/commit/5f0a760a2359e61b70cf5a82eff8250fd40f9b29))
- Add Rootstock ([#3624](https://github.com/ExodusMovement/exodus-hydra/issues/3624)) ([e53c7b5](https://github.com/ExodusMovement/exodus-hydra/commit/e53c7b5723d7ee6e2e3255dc346799d5800323af))
- add SOL unknown tokens to wallet ([#541](https://github.com/ExodusMovement/exodus-hydra/issues/541)) ([06d27fb](https://github.com/ExodusMovement/exodus-hydra/commit/06d27fb7e8a0d5cbaece9d393fd9cfa440e9f462))
- add Solana monitor ([#16](https://github.com/ExodusMovement/exodus-hydra/issues/16)) ([0e254b5](https://github.com/ExodusMovement/exodus-hydra/commit/0e254b59bd0f950bb105012a0b7c029cbb337d3c))
- add Sovryn DLLR (RSK) ([#4582](https://github.com/ExodusMovement/exodus-hydra/issues/4582)) ([2f01de8](https://github.com/ExodusMovement/exodus-hydra/commit/2f01de847a3ac0e4c2c25603e5851cd68d8098d6))
- add STATUS.DISABLED for custom tokens ([#2665](https://github.com/ExodusMovement/exodus-hydra/issues/2665)) ([205052a](https://github.com/ExodusMovement/exodus-hydra/commit/205052af74a7236f877b3d597ca5226cf1b31dd6))
- add support for AVAX, BSC, FTM, MATIC base assets (dev) ([#1210](https://github.com/ExodusMovement/exodus-hydra/issues/1210)) ([20d0f8b](https://github.com/ExodusMovement/exodus-hydra/commit/20d0f8b6f78b57151772975c196a4c9e0667aced))
- add support for Cardano (ADA) ([#2891](https://github.com/ExodusMovement/exodus-hydra/issues/2891)) ([3977d31](https://github.com/ExodusMovement/exodus-hydra/commit/3977d31b67b36070df9ef56893fda8771cb3afbc))
- add txLog ([#17](https://github.com/ExodusMovement/exodus-hydra/issues/17)) ([71af1df](https://github.com/ExodusMovement/exodus-hydra/commit/71af1df6364c74863970d1b80e8597e91851dd99))
- add Unverified tokens ([#862](https://github.com/ExodusMovement/exodus-hydra/issues/862)) ([5061406](https://github.com/ExodusMovement/exodus-hydra/commit/5061406e29ad0b984875bd4bbf10fdbe1ca34c9d))
- add USDT and USDC Algo to available assets ([#2040](https://github.com/ExodusMovement/exodus-hydra/issues/2040)) ([b6c32f5](https://github.com/ExodusMovement/exodus-hydra/commit/b6c32f5b3c560773ffe5bed4aa85ce49350fab8a))
- add wallet history screen ([#126](https://github.com/ExodusMovement/exodus-hydra/issues/126)) ([28bd951](https://github.com/ExodusMovement/exodus-hydra/commit/28bd951c1851098c2a707aba20477fd3703dbd06))
- adding btc send (v2) ([#3036](https://github.com/ExodusMovement/exodus-hydra/issues/3036)) ([95e8db8](https://github.com/ExodusMovement/exodus-hydra/commit/95e8db8688811e3bdc5fe1197cf452e3068070c9))
- asset plugin architecture ([#4712](https://github.com/ExodusMovement/exodus-hydra/issues/4712)) ([dace647](https://github.com/ExodusMovement/exodus-hydra/commit/dace647f51b6174711f76e9a15409202ae8d12db))
- auto detect received ethereum tokens ([#789](https://github.com/ExodusMovement/exodus-hydra/issues/789)) ([96afee8](https://github.com/ExodusMovement/exodus-hydra/commit/96afee8af301cfd6842a834c1333cca533158469))
- automatically add tokens from contract transactions ([#516](https://github.com/ExodusMovement/exodus-hydra/issues/516)) ([c564eef](https://github.com/ExodusMovement/exodus-hydra/commit/c564eef8887d630cfb563d2f1586559e994a6fae))
- balances for history based assets (e.g. ethereum) ([#736](https://github.com/ExodusMovement/exodus-hydra/issues/736)) ([39f0f9d](https://github.com/ExodusMovement/exodus-hydra/commit/39f0f9d376a728d32f9c16304821d9fab98484ee))
- balances module ([#513](https://github.com/ExodusMovement/exodus-hydra/issues/513)) ([8ba1794](https://github.com/ExodusMovement/exodus-hydra/commit/8ba1794e3fd316577ea938b79e21e763727efa26))
- basic cosmos send, receive, history ([#3911](https://github.com/ExodusMovement/exodus-hydra/issues/3911)) ([6b8bdf9](https://github.com/ExodusMovement/exodus-hydra/commit/6b8bdf9697ee0a07ea0a2d513014e76a47e8410f))
- basic osmosis send, receive, history ([#4075](https://github.com/ExodusMovement/exodus-hydra/issues/4075)) ([3c86e17](https://github.com/ExodusMovement/exodus-hydra/commit/3c86e178f641115707d9eeceadaf151cc5e3393a))
- bitcoin in production ([#3139](https://github.com/ExodusMovement/exodus-hydra/issues/3139)) ([14e4099](https://github.com/ExodusMovement/exodus-hydra/commit/14e4099adbf748ab65fe801a2af793e6dc61a5c4))
- bitcoin, bitcointestnet, bitcoinregtest v1 (1) ([#2779](https://github.com/ExodusMovement/exodus-hydra/issues/2779)) ([65fd425](https://github.com/ExodusMovement/exodus-hydra/commit/65fd425220d74e30c176e483cae8557b96ea8754))
- bitcointestnet/bitcoinregtest as bitcoin ([#3687](https://github.com/ExodusMovement/exodus-hydra/issues/3687)) ([e858597](https://github.com/ExodusMovement/exodus-hydra/commit/e858597c633817bc6e555bc5b01a743f0e3634a5))
- cache fetches from CT service ([#533](https://github.com/ExodusMovement/exodus-hydra/issues/533)) ([85bc2a5](https://github.com/ExodusMovement/exodus-hydra/commit/85bc2a542f0da679a37f76fb6fc30f9fcbf3300a))
- combined assets ui in manage assets ([#837](https://github.com/ExodusMovement/exodus-hydra/issues/837)) ([dc82c39](https://github.com/ExodusMovement/exodus-hydra/commit/dc82c39cee8ea7e14042bd01fbda388b7ee8e5e8))
- combined ethereum ([#4214](https://github.com/ExodusMovement/exodus-hydra/issues/4214)) ([4e99d35](https://github.com/ExodusMovement/exodus-hydra/commit/4e99d359c0af188a863e3fc47e74038aa563d44a))
- **ct:** Add ability to test Custom Tokens data when curating ([#3399](https://github.com/ExodusMovement/exodus-hydra/issues/3399)) ([24b0574](https://github.com/ExodusMovement/exodus-hydra/commit/24b05747fd449f62e9b6ce6dbe729868c40428ef))
- custom token prerequisites ([#270](https://github.com/ExodusMovement/exodus-hydra/issues/270)) ([5274cae](https://github.com/ExodusMovement/exodus-hydra/commit/5274cae4575b9aa8423677e816937f07f24bb847))
- decouple assets module test from client ([#5067](https://github.com/ExodusMovement/exodus-hydra/issues/5067)) ([8039d29](https://github.com/ExodusMovement/exodus-hydra/commit/8039d29ce80f02571c4db89e3fd6937e91aa956a))
- Delete remote custom token icons from storage when not used ([#4335](https://github.com/ExodusMovement/exodus-hydra/issues/4335)) ([73383ab](https://github.com/ExodusMovement/exodus-hydra/commit/73383ab042f1a2046bd62b202c0d8656d4705a26))
- dynamic tokens in Solana monitor ([#150](https://github.com/ExodusMovement/exodus-hydra/issues/150)) ([6d60339](https://github.com/ExodusMovement/exodus-hydra/commit/6d60339733d3f32fe5c30c36d682878a36078e1e))
- enable ADA in production ([#2984](https://github.com/ExodusMovement/exodus-hydra/issues/2984)) ([de3c95b](https://github.com/ExodusMovement/exodus-hydra/commit/de3c95bb8f1ebf35ea142538cde961645f3b57bd))
- enable ALGO custom tokens ([#1198](https://github.com/ExodusMovement/exodus-hydra/issues/1198)) ([024aedd](https://github.com/ExodusMovement/exodus-hydra/commit/024aedd33491fa5d45d2b170cccc221e8276a62c))
- enable Algorand in prod ([#1683](https://github.com/ExodusMovement/exodus-hydra/issues/1683)) ([a38f75c](https://github.com/ExodusMovement/exodus-hydra/commit/a38f75cb2248150f8cdcaf55de47ceedc6cb3105))
- enable arbitrum assets in prod ([#3857](https://github.com/ExodusMovement/exodus-hydra/issues/3857)) ([0e10d15](https://github.com/ExodusMovement/exodus-hydra/commit/0e10d1538f46064ede31277a4fea16bfeedab36f))
- enable arbitrum networks in prod ([#3733](https://github.com/ExodusMovement/exodus-hydra/issues/3733)) ([87f691a](https://github.com/ExodusMovement/exodus-hydra/commit/87f691acd9eaacaa2b456fcc1dee5c09762721b0))
- Enable AURORA Custom Tokens ([#4456](https://github.com/ExodusMovement/exodus-hydra/issues/4456)) ([fb112ca](https://github.com/ExodusMovement/exodus-hydra/commit/fb112cab7a71235ffa193121881c1501c421c9e5))
- Enable AURORA to PROD ([#4458](https://github.com/ExodusMovement/exodus-hydra/issues/4458)) ([11b9e36](https://github.com/ExodusMovement/exodus-hydra/commit/11b9e364a5f70f2e6945e72e04a750f720373d3d))
- enable AVAX in prod ([#2368](https://github.com/ExodusMovement/exodus-hydra/issues/2368)) ([737d184](https://github.com/ExodusMovement/exodus-hydra/commit/737d1848094aab630ad1821d96d75dc93d4a6b74))
- enable BASE custom tokens ([#4559](https://github.com/ExodusMovement/exodus-hydra/issues/4559)) ([956ea5e](https://github.com/ExodusMovement/exodus-hydra/commit/956ea5e1d0997db3bd42842de6cabc614660cc02))
- Enable BASE mainnet to PROD (backport) ([#4793](https://github.com/ExodusMovement/exodus-hydra/issues/4793)) ([3228627](https://github.com/ExodusMovement/exodus-hydra/commit/3228627c4103d1c8eb59965ff4222f30cf68c431))
- enable BSC asset and support it in wallet ([#2108](https://github.com/ExodusMovement/exodus-hydra/issues/2108)) ([bc15600](https://github.com/ExodusMovement/exodus-hydra/commit/bc15600f111a524a43f00d5ec8fac2c01cd264b8))
- enable BSC custom tokens in prod ([#2246](https://github.com/ExodusMovement/exodus-hydra/issues/2246)) ([ddc06c4](https://github.com/ExodusMovement/exodus-hydra/commit/ddc06c4aef62b0950543506517c4a9fb814ceb34))
- enable DAI, USDC, USDT, LINK on Ethereum ([#777](https://github.com/ExodusMovement/exodus-hydra/issues/777)) ([7cc3d4e](https://github.com/ExodusMovement/exodus-hydra/commit/7cc3d4eb38e4871526d3cf0f32cc36fb44858cb7))
- Enable FLARE asset to PROD ([#4345](https://github.com/ExodusMovement/exodus-hydra/issues/4345)) ([f27489f](https://github.com/ExodusMovement/exodus-hydra/commit/f27489f009ce5597edccb6a6ae69f2a0deb27184))
- Enable Flare Custom Tokens ([#4291](https://github.com/ExodusMovement/exodus-hydra/issues/4291)) ([c5f3e52](https://github.com/ExodusMovement/exodus-hydra/commit/c5f3e52f8ad2e85207b23ed28fd31bf0d5b6ebf9))
- enable matic as default asset ([#1997](https://github.com/ExodusMovement/exodus-hydra/issues/1997)) ([eaed1ed](https://github.com/ExodusMovement/exodus-hydra/commit/eaed1ed4226c810f2b23a98630eff61947e4ac14))
- enable optimism in prod ([#4102](https://github.com/ExodusMovement/exodus-hydra/issues/4102)) ([940a1ba](https://github.com/ExodusMovement/exodus-hydra/commit/940a1babe607110190659f5e4c06c1dcf0953acf))
- enable Polygon custom tokens in prod ([#2005](https://github.com/ExodusMovement/exodus-hydra/issues/2005)) ([50f49fd](https://github.com/ExodusMovement/exodus-hydra/commit/50f49fd29defd9f6e193540a43ae64a72d2dae3f))
- enable Polygon in prod ([#1849](https://github.com/ExodusMovement/exodus-hydra/issues/1849)) ([6cf44ef](https://github.com/ExodusMovement/exodus-hydra/commit/6cf44eff7844ee0affb3bc8e6d0baf2225c8c0cc))
- Enable Rootstock Custom Tokens ([#3782](https://github.com/ExodusMovement/exodus-hydra/issues/3782)) ([fd9b5ca](https://github.com/ExodusMovement/exodus-hydra/commit/fd9b5caee5a056862b3a062e1137c36cb41cc3ad))
- Enable Rootstock for Prod ([#3729](https://github.com/ExodusMovement/exodus-hydra/issues/3729)) ([b0b2c8f](https://github.com/ExodusMovement/exodus-hydra/commit/b0b2c8f17f0e7e0651b49237f0292a02ef8e7e9e))
- enhance asset (de)serialization ([#3103](https://github.com/ExodusMovement/exodus-hydra/issues/3103)) ([15674ae](https://github.com/ExodusMovement/exodus-hydra/commit/15674aea753eac1653ae3e2ccfd7d93170517bae))
- EVM createAssetFactory ([#4776](https://github.com/ExodusMovement/exodus-hydra/issues/4776)) ([beb5aa2](https://github.com/ExodusMovement/exodus-hydra/commit/beb5aa2a87e6beeca27e96d1196233a6625264be))
- **exodex:** add AVAX default asset ([#2278](https://github.com/ExodusMovement/exodus-hydra/issues/2278)) ([7a41d29](https://github.com/ExodusMovement/exodus-hydra/commit/7a41d297c4e6367f0eda68197e65f9df3d472544))
- **exodex:** enable binance smart chain swaps ([#2080](https://github.com/ExodusMovement/exodus-hydra/issues/2080)) ([85be19e](https://github.com/ExodusMovement/exodus-hydra/commit/85be19e4926791bb3c45676baa900338d5338c8b))
- **exodex:** matic swap in UI ([#1819](https://github.com/ExodusMovement/exodus-hydra/issues/1819)) ([fda1a3a](https://github.com/ExodusMovement/exodus-hydra/commit/fda1a3af72c8b5909561c2d5fcdb40aad529a023)), closes [#1919](https://github.com/ExodusMovement/exodus-hydra/issues/1919)
- **exodex:** move business logic to sw ([#991](https://github.com/ExodusMovement/exodus-hydra/issues/991)) ([25faced](https://github.com/ExodusMovement/exodus-hydra/commit/25faced17d3dd5e8e66dd3a3197e67f11815afef)), closes [#1005](https://github.com/ExodusMovement/exodus-hydra/issues/1005) [#1021](https://github.com/ExodusMovement/exodus-hydra/issues/1021) [#1028](https://github.com/ExodusMovement/exodus-hydra/issues/1028) [#1035](https://github.com/ExodusMovement/exodus-hydra/issues/1035) [#1036](https://github.com/ExodusMovement/exodus-hydra/issues/1036) [#1056](https://github.com/ExodusMovement/exodus-hydra/issues/1056)
- **exodex:** swap on avalanchec network ([#2311](https://github.com/ExodusMovement/exodus-hydra/issues/2311)) ([7b81d5a](https://github.com/ExodusMovement/exodus-hydra/commit/7b81d5ad2ecb18e63b6bdff7bbc2e04d52495539))
- extend assets api to export key identifier metadata ([#2166](https://github.com/ExodusMovement/exodus-hydra/issues/2166)) ([4f9e242](https://github.com/ExodusMovement/exodus-hydra/commit/4f9e242119a086fbc7df4557aaa80de4f8ff7f7d))
- factor out availableAssetModule ([#1924](https://github.com/ExodusMovement/exodus-hydra/issues/1924)) ([8e60e95](https://github.com/ExodusMovement/exodus-hydra/commit/8e60e95a1ec7604c346b3e54acedd80b0463f0f9))
- fantom custom tokens in prod ([#2557](https://github.com/ExodusMovement/exodus-hydra/issues/2557)) ([7ca49e4](https://github.com/ExodusMovement/exodus-hydra/commit/7ca49e4c0c1af1411185838f4e03659d9e0a6f36))
- feature flag assets ([#1066](https://github.com/ExodusMovement/exodus-hydra/issues/1066)) ([2f8b1f9](https://github.com/ExodusMovement/exodus-hydra/commit/2f8b1f927281392bbfa0886360764d3786a25fd5))
- fetch staking data in monitor ([#49](https://github.com/ExodusMovement/exodus-hydra/issues/49)) ([0b5b4d9](https://github.com/ExodusMovement/exodus-hydra/commit/0b5b4d916801f40b79eebd43364aa1827ae4f463))
- fiat transactions history ui ([#421](https://github.com/ExodusMovement/exodus-hydra/issues/421)) ([52c819d](https://github.com/ExodusMovement/exodus-hydra/commit/52c819d98890a8781a9ab372c9a37a6ba0e36396))
- filter out offensive tokens ([#3258](https://github.com/ExodusMovement/exodus-hydra/issues/3258)) ([97df94f](https://github.com/ExodusMovement/exodus-hydra/commit/97df94f6955a6510bbb5d314dde1d41f61303f80))
- Flare Send/Receive ([#4290](https://github.com/ExodusMovement/exodus-hydra/issues/4290)) ([7bc3567](https://github.com/ExodusMovement/exodus-hydra/commit/7bc3567d77d4a962fb4481051b971b3c4a604bc9))
- goerli evm ([#1863](https://github.com/ExodusMovement/exodus-hydra/issues/1863)) ([6ad6fff](https://github.com/ExodusMovement/exodus-hydra/commit/6ad6fffe2678bf12cd2bcfaf716a81fecd2a08f1))
- handle ADA utxo reserved collateral ([#3367](https://github.com/ExodusMovement/exodus-hydra/issues/3367)) ([395fcbf](https://github.com/ExodusMovement/exodus-hydra/commit/395fcbf171e26c08956b0802f8e81647aa361ff6))
- handle Contract transaction type ([#399](https://github.com/ExodusMovement/exodus-hydra/issues/399)) ([76e08de](https://github.com/ExodusMovement/exodus-hydra/commit/76e08de3d1689506e2ac08faaf7138afe4ba23af))
- hide ADA tokens behind feature flag ([#3311](https://github.com/ExodusMovement/exodus-hydra/issues/3311)) ([fd3e3c6](https://github.com/ExodusMovement/exodus-hydra/commit/fd3e3c6ed96b4a6df934eba4fee64c047155734a))
- implement get-spendable-balance selector ([#343](https://github.com/ExodusMovement/exodus-hydra/issues/343)) ([5d6ebcb](https://github.com/ExodusMovement/exodus-hydra/commit/5d6ebcb515dcb0cc309fb6eeec5669233236c26a))
- initial custom tokens support ([#323](https://github.com/ExodusMovement/exodus-hydra/issues/323)) ([59bae65](https://github.com/ExodusMovement/exodus-hydra/commit/59bae655b17b2aaaf85f69d6fc3935ada514046c))
- integrate cosmos provider ([#4288](https://github.com/ExodusMovement/exodus-hydra/issues/4288)) ([cc3af7b](https://github.com/ExodusMovement/exodus-hydra/commit/cc3af7b57b8d08ead19c536662635dd8f65a23bd))
- load assets in UI through RPC ([#280](https://github.com/ExodusMovement/exodus-hydra/issues/280)) ([8afa7d4](https://github.com/ExodusMovement/exodus-hydra/commit/8afa7d4af6a7bb94fa00cb27ca639e1f39ebac9f))
- make fantommainnet default enabled ([#4613](https://github.com/ExodusMovement/exodus-hydra/issues/4613)) ([a40d84f](https://github.com/ExodusMovement/exodus-hydra/commit/a40d84fd86154f79521916111dcfab8e34df44bd))
- manage asset tags ([#977](https://github.com/ExodusMovement/exodus-hydra/issues/977)) ([c5a4756](https://github.com/ExodusMovement/exodus-hydra/commit/c5a4756683716247d50311213954416b74661338))
- manage assets screen ([#703](https://github.com/ExodusMovement/exodus-hydra/issues/703)) ([1711adf](https://github.com/ExodusMovement/exodus-hydra/commit/1711adff508341c2c3bcd536deef9c56ec1498ae))
- **nfts:** add ability to send Algorand NFTs ([#1552](https://github.com/ExodusMovement/exodus-hydra/issues/1552)) ([cc3628d](https://github.com/ExodusMovement/exodus-hydra/commit/cc3628ddc365aa16d90bb768d5e07a2b5aee9ec3)), closes [#1661](https://github.com/ExodusMovement/exodus-hydra/issues/1661)
- **nfts:** add support for sending solana pNFTs ([#4315](https://github.com/ExodusMovement/exodus-hydra/issues/4315)) ([672f8b4](https://github.com/ExodusMovement/exodus-hydra/commit/672f8b4d3190f28d6e0df72cb030d7792e1d8c57))
- **nfts:** receive and send cardano nfts ([#3225](https://github.com/ExodusMovement/exodus-hydra/issues/3225)) ([4c46349](https://github.com/ExodusMovement/exodus-hydra/commit/4c4634951a32bccd569a85815c8b3cc29c9a7c02))
- pass Ethereum deps to Apps RPC ([#715](https://github.com/ExodusMovement/exodus-hydra/issues/715)) ([4315497](https://github.com/ExodusMovement/exodus-hydra/commit/43154975fbe67a75cbf6c549dc6f39a7377fbced))
- polygon staking selectors ([#4824](https://github.com/ExodusMovement/exodus-hydra/issues/4824)) ([91f6cbf](https://github.com/ExodusMovement/exodus-hydra/commit/91f6cbf9a73502f37f37fb4315dc5bc2cd3346a3))
- polygon staking UI integration ([#4900](https://github.com/ExodusMovement/exodus-hydra/issues/4900)) ([55c8df1](https://github.com/ExodusMovement/exodus-hydra/commit/55c8df114099d129a69a706db0362996d68981ad))
- **polygon-staking:** track everstake delegations ([#5030](https://github.com/ExodusMovement/exodus-hydra/issues/5030)) ([2a7cbe4](https://github.com/ExodusMovement/exodus-hydra/commit/2a7cbe452efb196f58bbbc2525c1a48da18025dc))
- **polygon:** core logic ([#4806](https://github.com/ExodusMovement/exodus-hydra/issues/4806)) ([d53ffe2](https://github.com/ExodusMovement/exodus-hydra/commit/d53ffe2e212fb1ec5f9b0747d9902e698eb65a41))
- **referrals:** optin USDC with faucet when KYC verified ([#2709](https://github.com/ExodusMovement/exodus-hydra/issues/2709)) ([aded023](https://github.com/ExodusMovement/exodus-hydra/commit/aded023512192ecaedb00a67176e6989e58a87a7))
- **referrals:** set dev faucet url ([#2788](https://github.com/ExodusMovement/exodus-hydra/issues/2788)) ([2ba1c1d](https://github.com/ExodusMovement/exodus-hydra/commit/2ba1c1de00b469ddd3bb8690a72a2b324577a5f4))
- refresh solana monitor on new tokens ([#593](https://github.com/ExodusMovement/exodus-hydra/issues/593)) ([4cebad0](https://github.com/ExodusMovement/exodus-hydra/commit/4cebad017538da775c172cbb0dcfbe2234075897))
- run monitors in background ([#22](https://github.com/ExodusMovement/exodus-hydra/issues/22)) ([5cda3b3](https://github.com/ExodusMovement/exodus-hydra/commit/5cda3b3cfb8296286871ea277d98877db04dedcb))
- search custom tokens from ManageAssets screen ([#794](https://github.com/ExodusMovement/exodus-hydra/issues/794)) ([f4ce259](https://github.com/ExodusMovement/exodus-hydra/commit/f4ce259630a8ef3b00f44f93919bbccccaca5e1d))
- select verified custom tokens from list ([#576](https://github.com/ExodusMovement/exodus-hydra/issues/576)) ([5aaa6fd](https://github.com/ExodusMovement/exodus-hydra/commit/5aaa6fdf0934c9e4b2e82903344f174c47036260))
- show notification when tx received ([#3924](https://github.com/ExodusMovement/exodus-hydra/issues/3924)) ([c71ec41](https://github.com/ExodusMovement/exodus-hydra/commit/c71ec4104f153817dca8cf1ac24ca19246234d27))
- show testnets at the bottom ([#4306](https://github.com/ExodusMovement/exodus-hydra/issues/4306)) ([c9143b5](https://github.com/ExodusMovement/exodus-hydra/commit/c9143b53702c307e2e8ec26f95d579c63e71442f))
- start preparing assets for custom tokens support ([#149](https://github.com/ExodusMovement/exodus-hydra/issues/149)) ([5dbf0bb](https://github.com/ExodusMovement/exodus-hydra/commit/5dbf0bbdfee70b8fdbeba3b778418e7eb0be8b9e))
- support bumping for ETH tx send ([#3164](https://github.com/ExodusMovement/exodus-hydra/issues/3164)) ([1f3d912](https://github.com/ExodusMovement/exodus-hydra/commit/1f3d912a040d39eb45ceae76b716afa82643238a))
- temporary assets-module directory prior migration ([#5097](https://github.com/ExodusMovement/exodus-hydra/issues/5097)) ([ac08e3a](https://github.com/ExodusMovement/exodus-hydra/commit/ac08e3a62bfd95078cafb0c1a7fbe45467e593fd))
- toggle 'enable multichain assets' on ([#1283](https://github.com/ExodusMovement/exodus-hydra/issues/1283)) ([ab62e1f](https://github.com/ExodusMovement/exodus-hydra/commit/ab62e1f5dc9757f752606a81558dbf661f7d2726))
- trust unverified tokens ([#4096](https://github.com/ExodusMovement/exodus-hydra/issues/4096)) ([7f487c5](https://github.com/ExodusMovement/exodus-hydra/commit/7f487c5958186b20c3cf5e547f2b1b8e3622b51c))
- update cardano account state after broadcasting tx ([#3615](https://github.com/ExodusMovement/exodus-hydra/issues/3615)) ([f059dd4](https://github.com/ExodusMovement/exodus-hydra/commit/f059dd4f90f2cbc342ea31e5852282f75116d237))
- update custom tokens ([#903](https://github.com/ExodusMovement/exodus-hydra/issues/903)) ([de0976b](https://github.com/ExodusMovement/exodus-hydra/commit/de0976b6031581182ac9481cb07a73ed31ecfcb8))
- update default assets (add KIN, USDC, USDT) ([#508](https://github.com/ExodusMovement/exodus-hydra/issues/508)) ([ba513d7](https://github.com/ExodusMovement/exodus-hydra/commit/ba513d79839c5a7b39bf758f6ce62e1028d08cb9))
- update default enabled assets ([#4475](https://github.com/ExodusMovement/exodus-hydra/issues/4475)) ([934eb26](https://github.com/ExodusMovement/exodus-hydra/commit/934eb26b35b1ae9e3fd788c3f4c9782a1b886af6))
- wallet screen ([#62](https://github.com/ExodusMovement/exodus-hydra/issues/62)) ([6cb1963](https://github.com/ExodusMovement/exodus-hydra/commit/6cb1963b4c1378e8fca37abc42d27b18f2b2b037))

### Bug Fixes

- add `bsc` to `available` assets, display `BSC Total balance` not `BNB` ([#2138](https://github.com/ExodusMovement/exodus-hydra/issues/2138)) ([3a636b2](https://github.com/ExodusMovement/exodus-hydra/commit/3a636b2ef1795f89afff150a3c80520235c2d25d))
- add ADA & SOL minimum staking amount check ([#4775](https://github.com/ExodusMovement/exodus-hydra/issues/4775)) ([147308e](https://github.com/ExodusMovement/exodus-hydra/commit/147308ef9c886a4881bb0da42ce3c8230eba1b94))
- add ALGO custom token (with opt-in) ([#1259](https://github.com/ExodusMovement/exodus-hydra/issues/1259)) ([8989ec0](https://github.com/ExodusMovement/exodus-hydra/commit/8989ec0e50641b0aa1b80d6423dddae81517b0d4))
- Add Custom tokens without icon by address ([#4425](https://github.com/ExodusMovement/exodus-hydra/issues/4425)) ([558c3fd](https://github.com/ExodusMovement/exodus-hydra/commit/558c3fd1561030a23c861a603a2375b869020fe4))
- add token error message ([#1568](https://github.com/ExodusMovement/exodus-hydra/issues/1568)) ([82524e1](https://github.com/ExodusMovement/exodus-hydra/commit/82524e1ed063d0f2be451ce358dc237a7991fd09))
- adding built in assets as custom tokens ([#523](https://github.com/ExodusMovement/exodus-hydra/issues/523)) ([1ac9127](https://github.com/ExodusMovement/exodus-hydra/commit/1ac91279f8cd1c72a7ae21d18f548368a3274148))
- ALGO custom token error ([#1736](https://github.com/ExodusMovement/exodus-hydra/issues/1736)) ([9dd237a](https://github.com/ExodusMovement/exodus-hydra/commit/9dd237aa2a6be2d5f71f80e9f6464b3508e0a185))
- assets module package.json ([#3924](https://github.com/ExodusMovement/exodus-hydra/issues/3924)) ([8145348](https://github.com/ExodusMovement/exodus-hydra/commit/8145348a4a6b53299e3fa511b6bdd324ddc4ff6e))
- **assets-features:** tests and lint ([#3925](https://github.com/ExodusMovement/exodus-hydra/issues/3925)) ([c55a2a9](https://github.com/ExodusMovement/exodus-hydra/commit/c55a2a9745d240f7f65f2947682260380e74e96f))
- build state using dynamic assets ([#648](https://github.com/ExodusMovement/exodus-hydra/issues/648)) ([c55838b](https://github.com/ExodusMovement/exodus-hydra/commit/c55838b8736026234fc39985fc83eec088f78cb0))
- correctly search for asset by assetId ([#4451](https://github.com/ExodusMovement/exodus-hydra/issues/4451)) ([d8a5624](https://github.com/ExodusMovement/exodus-hydra/commit/d8a56245714a35e4fba70b03eb441bab65e41f2a))
- correctly separate newly added from present custom tokens ([#2666](https://github.com/ExodusMovement/exodus-hydra/issues/2666)) ([35de7b1](https://github.com/ExodusMovement/exodus-hydra/commit/35de7b1d902948bab8788de0145e682145691a48))
- custom token add ([#2435](https://github.com/ExodusMovement/exodus-hydra/issues/2435)) ([1c93306](https://github.com/ExodusMovement/exodus-hydra/commit/1c93306bdf60e6b039368a2431e7fea3cf2f1c82))
- custom tokens search from ManageAssets ([#5001](https://github.com/ExodusMovement/exodus-hydra/issues/5001)) ([aa11c9e](https://github.com/ExodusMovement/exodus-hydra/commit/aa11c9ef4e3a9dc0771795843e35835923da8ca8))
- define validateAssetId avaxc fantom ([#2161](https://github.com/ExodusMovement/exodus-hydra/issues/2161)) ([1e3d844](https://github.com/ExodusMovement/exodus-hydra/commit/1e3d84428374fa192b985c983524c1bb1f5bc28a))
- define validateAssetId within BSC api ([#2142](https://github.com/ExodusMovement/exodus-hydra/issues/2142)) ([4a49aff](https://github.com/ExodusMovement/exodus-hydra/commit/4a49affb9d67933c09e19135852850732ade80e3))
- do not attempt to add unknown tokens already there ([#600](https://github.com/ExodusMovement/exodus-hydra/issues/600)) ([9e14898](https://github.com/ExodusMovement/exodus-hydra/commit/9e14898a41289b0d76590b5b424ce2eab3535eb3))
- enable Flare support in Exodus provider ([#4347](https://github.com/ExodusMovement/exodus-hydra/issues/4347)) ([4856b4c](https://github.com/ExodusMovement/exodus-hydra/commit/4856b4ca426e5f2466db92a34cdcf9bd3162e4ad))
- enable isRpcBalance for ETH monitor ([#2090](https://github.com/ExodusMovement/exodus-hydra/issues/2090)) ([8831543](https://github.com/ExodusMovement/exodus-hydra/commit/88315433211d6ca0b62810f5dd9f99b2007492d1))
- error message when adding an invalid custom token ([#796](https://github.com/ExodusMovement/exodus-hydra/issues/796)) ([1a8c71a](https://github.com/ExodusMovement/exodus-hydra/commit/1a8c71a2865f4cda0f303199cc2630c2be327bef))
- eth custom fee deserialization issue ([#4253](https://github.com/ExodusMovement/exodus-hydra/issues/4253)) ([4d7b0fd](https://github.com/ExodusMovement/exodus-hydra/commit/4d7b0fd29513576e41238609307c2a557b10ea3d))
- ETH sending all with hardcoded gas Limit ([#2290](https://github.com/ExodusMovement/exodus-hydra/issues/2290)) ([ab72ba5](https://github.com/ExodusMovement/exodus-hydra/commit/ab72ba5260cbc799f51f2377e3cba8b017a19654))
- eth-like missing getFee imports after multiple merges ([#3789](https://github.com/ExodusMovement/exodus-hydra/issues/3789)) ([8424e14](https://github.com/ExodusMovement/exodus-hydra/commit/8424e14490f9cf6f465048a6b77dcb36c54bff9b))
- **eth:** steth balance with rewards ([#1057](https://github.com/ExodusMovement/exodus-hydra/issues/1057)) ([b714896](https://github.com/ExodusMovement/exodus-hydra/commit/b714896ce769c4bf57885a2c24bb14ea5fce50fa))
- **exodex:** increase eth gas fees ([#3143](https://github.com/ExodusMovement/exodus-hydra/issues/3143)) ([ed35b20](https://github.com/ExodusMovement/exodus-hydra/commit/ed35b2049e385e0b7a0a62595368dc033cbb084b))
- **exodex:** retrieve gas price data from fee monitor ([#2129](https://github.com/ExodusMovement/exodus-hydra/issues/2129)) ([c878109](https://github.com/ExodusMovement/exodus-hydra/commit/c8781091c24c58fe45855ab40864f063f9bec899))
- fetchGasLimit for evm tokens ([#3985](https://github.com/ExodusMovement/exodus-hydra/issues/3985)) ([b530478](https://github.com/ExodusMovement/exodus-hydra/commit/b5304784e56efa24c363c19c6157910376b6ae16))
- get ADA token params from assetId ([#3541](https://github.com/ExodusMovement/exodus-hydra/issues/3541)) ([3054f5f](https://github.com/ExodusMovement/exodus-hydra/commit/3054f5f10cd4d181400e04a48711d6b64c36bca5))
- make ADA custom-token Nile-only ([#3295](https://github.com/ExodusMovement/exodus-hydra/issues/3295)) ([b2917e7](https://github.com/ExodusMovement/exodus-hydra/commit/b2917e7dad1584d225d2c55977311c2b7074cde6))
- missing function in matic api object ([#1953](https://github.com/ExodusMovement/exodus-hydra/issues/1953)) ([19c1091](https://github.com/ExodusMovement/exodus-hydra/commit/19c1091cb44c584d20f03804fa45d3c842d955c0))
- **nfts:** fix sending cardano NFT ([#3370](https://github.com/ExodusMovement/exodus-hydra/issues/3370)) ([ef437f0](https://github.com/ExodusMovement/exodus-hydra/commit/ef437f056afc2427d4fe816c154846855ba7a098))
- pass whole asset to AssetIcon ([#528](https://github.com/ExodusMovement/exodus-hydra/issues/528)) ([9256484](https://github.com/ExodusMovement/exodus-hydra/commit/9256484a39409a98bdcef08775c805e0736bdb73))
- paxg 0.02% tax row when sending ([#3351](https://github.com/ExodusMovement/exodus-hydra/issues/3351)) ([00741a3](https://github.com/ExodusMovement/exodus-hydra/commit/00741a3eecbbf5fbb24cf4e0238206e2648e323f))
- per token feature flag for balances ([#1753](https://github.com/ExodusMovement/exodus-hydra/issues/1753)) ([1524bc5](https://github.com/ExodusMovement/exodus-hydra/commit/1524bc5f30f6f68b52e9eb159c994e29783108ea))
- preserve asset APIs shape ([#2387](https://github.com/ExodusMovement/exodus-hydra/issues/2387)) ([f0abd59](https://github.com/ExodusMovement/exodus-hydra/commit/f0abd59db35d737be5761ea4b61abdb1eb947c9d))
- remove ADA adaAmount field from utxos ([#4074](https://github.com/ExodusMovement/exodus-hydra/issues/4074)) ([c804d80](https://github.com/ExodusMovement/exodus-hydra/commit/c804d8020f9c878c048c8bfb05ddd341475b927d))
- resolve issue causing slow restore wallet ([#1845](https://github.com/ExodusMovement/exodus-hydra/issues/1845)) ([8c60356](https://github.com/ExodusMovement/exodus-hydra/commit/8c60356082385ae470a7225627873006029fa0cc))
- revert accidentally reverted commits (backport) ([#4948](https://github.com/ExodusMovement/exodus-hydra/issues/4948)) ([f1c8ef1](https://github.com/ExodusMovement/exodus-hydra/commit/f1c8ef1b28776449880575a1cd07e31d9b135959))
- Send Aurora Tokens ([#4841](https://github.com/ExodusMovement/exodus-hydra/issues/4841)) ([0803e99](https://github.com/ExodusMovement/exodus-hydra/commit/0803e998321c4da8c1f41e2ff783bb47f6a4fb2b))
- serialize cursor correctly ([#3749](https://github.com/ExodusMovement/exodus-hydra/issues/3749)) ([8956d93](https://github.com/ExodusMovement/exodus-hydra/commit/8956d93b72d72c5f310d7f52529de92e02443444))
- show cardano as staking ([#3995](https://github.com/ExodusMovement/exodus-hydra/issues/3995)) ([9144eba](https://github.com/ExodusMovement/exodus-hydra/commit/9144eba98ef7f14228564da6b71f9ff6384f822a))
- skip ethereum when checking if assets restored ([#720](https://github.com/ExodusMovement/exodus-hydra/issues/720)) ([3841c58](https://github.com/ExodusMovement/exodus-hydra/commit/3841c58d9b27b110ea4b2673670800b0c0cf3b44))
- unify eth monitor helper ([#1046](https://github.com/ExodusMovement/exodus-hydra/issues/1046)) ([40d94c0](https://github.com/ExodusMovement/exodus-hydra/commit/40d94c07836824a3e3f0fa4c59d28d8aa0e83d04))
- update getTokensBalance call ([#550](https://github.com/ExodusMovement/exodus-hydra/issues/550)) ([870476f](https://github.com/ExodusMovement/exodus-hydra/commit/870476f95b78a2ae389116e7587d82a5af22836f))

### Reverts

- enable arbitrum networks in prod ([#3733](https://github.com/ExodusMovement/exodus-hydra/issues/3733)) ([#3748](https://github.com/ExodusMovement/exodus-hydra/issues/3748)) ([44a9033](https://github.com/ExodusMovement/exodus-hydra/commit/44a903346d020103a86f841ef85ed3a339b2e1de))

## [1.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.5.0...@exodus/assets-feature@1.6.0) (2023-09-07)

### Features

- add asset preferences to assets-feature redux module ([#3879](https://github.com/ExodusMovement/exodus-hydra/issues/3879)) ([6b60a16](https://github.com/ExodusMovement/exodus-hydra/commit/6b60a162a2af845374911ccacf1c58dbf2620523))
- asset preferences api ([#3877](https://github.com/ExodusMovement/exodus-hydra/issues/3877)) ([5f1798b](https://github.com/ExodusMovement/exodus-hydra/commit/5f1798bc4ce616e4c762203b8f1940b898231aa1))

### Bug Fixes

- asset-feature tests ([#3911](https://github.com/ExodusMovement/exodus-hydra/issues/3911)) ([c26d1ec](https://github.com/ExodusMovement/exodus-hydra/commit/c26d1ec7e0b32e1940c8dc6e969a5cb815661e20))

## [1.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.4.1...@exodus/assets-feature@1.5.0) (2023-08-30)

### Features

- always emit assets-load onStart and onLoad ([#3766](https://github.com/ExodusMovement/exodus-hydra/issues/3766)) ([54eafe5](https://github.com/ExodusMovement/exodus-hydra/commit/54eafe503e1149c8e35e7bf3b5aff275af62e0f4))

## [1.4.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.4.0...@exodus/assets-feature@1.4.1) (2023-08-30)

**Note:** Version bump only for package @exodus/assets-feature

## [1.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.3.0...@exodus/assets-feature@1.4.0) (2023-08-25)

### Features

- initialize assets module from ACI ([#3561](https://github.com/ExodusMovement/exodus-hydra/issues/3561)) ([8f32248](https://github.com/ExodusMovement/exodus-hydra/commit/8f322487c66a863d08eb6f1b9a8f89d058bd0f40))

## [1.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.2.0...@exodus/assets-feature@1.3.0) (2023-08-23)

### Features

- use assets redux module for assets selectors ([#3558](https://github.com/ExodusMovement/exodus-hydra/issues/3558)) ([4723c81](https://github.com/ExodusMovement/exodus-hydra/commit/4723c81f16d5915748e61ab51570b42bc89764f7))

## [1.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.1.0...@exodus/assets-feature@1.2.0) (2023-08-21)

### Features

- assets redux module ([#3453](https://github.com/ExodusMovement/exodus-hydra/issues/3453)) ([5d6e73c](https://github.com/ExodusMovement/exodus-hydra/commit/5d6e73c667f5f8ce8f830028572efa935994f6cd))

## [1.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/assets-feature@1.0.0...@exodus/assets-feature@1.1.0) (2023-08-21)

### Features

- assets-feature lifecycle plugin ([#3461](https://github.com/ExodusMovement/exodus-hydra/issues/3461)) ([43da5c7](https://github.com/ExodusMovement/exodus-hydra/commit/43da5c737c7d53b58f64a74f6fcaedf8557134ff))
- cleanup subscriptions `onStop` ([#3468](https://github.com/ExodusMovement/exodus-hydra/issues/3468)) ([b58e8da](https://github.com/ExodusMovement/exodus-hydra/commit/b58e8daa38288256500b109af0f3927023cff8b9))
