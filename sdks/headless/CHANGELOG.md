# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.0.0-rc.106](https://github.com/ExodusMovement/exodus/compare/@exodus/headless@5.0.0-rc.105...@exodus/headless@5.0.0-rc.106) (2026-11-21)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.105](https://github.com/ExodusMovement/exodus/compare/@exodus/headless@5.0.0-rc.104...@exodus/headless@5.0.0-rc.105) (2026-11-09)

### Features

- **asset-sources:** limit a wallet account to configured networks ([#48740](https://github.com/ExodusMovement/exodus/issues/48740)) ([5a9d173](https://github.com/ExodusMovement/exodus/commit/5a9d173f7335ed6112c644b6512756c5ca738909))

## [5.0.0-rc.104](https://github.com/ExodusMovement/exodus/compare/@exodus/headless@5.0.0-rc.103...@exodus/headless@5.0.0-rc.104) (2026-11-03)

### Features

- **app-process-mobile:** take @react-native-community/netinfo as a peer dependency ([#48362](https://github.com/ExodusMovement/exodus/issues/48362)) ([112e99d](https://github.com/ExodusMovement/exodus/commit/112e99dee8eed9deb7585ba7ce0449b60590b83f))

## [5.0.0-rc.103](https://github.com/ExodusMovement/exodus/compare/@exodus/headless@5.0.0-rc.102...@exodus/headless@5.0.0-rc.103) (2026-10-06)

### Bug Fixes

- **headless:** preserve safe reports when wallet state reads fail ([#46464](https://github.com/ExodusMovement/exodus/issues/46464)) ([7108ea1](https://github.com/ExodusMovement/exodus/commit/7108ea1c107301f382ef56c583c018e7e516a403))

## [5.0.0-rc.102](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.101...@exodus/headless@5.0.0-rc.102) (2026-07-20)

### ⚠ BREAKING CHANGES

- move wallet state atoms to wallet (#17228)

### Bug Fixes

- **argo:** add package.json exports map ([#17429](https://github.com/ExodusMovement/exodus-hydra/issues/17429)) ([61bde73](https://github.com/ExodusMovement/exodus-hydra/commit/61bde73f658c1dedf12c680c066e55d7f55d6d2e))

### Code Refactoring

- move wallet state atoms to wallet ([#17228](https://github.com/ExodusMovement/exodus-hydra/issues/17228)) ([faba834](https://github.com/ExodusMovement/exodus-hydra/commit/faba834045ccac67f100659befd4685886ca9dee))

## [5.0.0-rc.101](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.100...@exodus/headless@5.0.0-rc.101) (2026-07-01)

### Features

- **headless:** type redux IOC selectors ([#16944](https://github.com/ExodusMovement/exodus-hydra/issues/16944)) ([2bf3b9b](https://github.com/ExodusMovement/exodus-hydra/commit/2bf3b9bd7b3d211c4a72b73f3572b1937bc8eb99))

### Bug Fixes

- **headless:** resolve redux IOC selector types under nodenext ([#17426](https://github.com/ExodusMovement/exodus-hydra/issues/17426)) ([9785eb1](https://github.com/ExodusMovement/exodus-hydra/commit/9785eb18b6961a58a55c2c13cf5cbea9c4947350))

## [5.0.0-rc.100](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.98...@exodus/headless@5.0.0-rc.100) (2026-06-24)

### Features

- **account-security:** add active security warnings to Safe Report ([#17220](https://github.com/ExodusMovement/exodus-hydra/issues/17220)) ([f55a50e](https://github.com/ExodusMovement/exodus-hydra/commit/f55a50eef2a937e00170483d3943af7eee2edc71))
- **oxlint-plugin-hydra:** port @exodus/\* eslint rules to oxlint jsPlugins ([#17280](https://github.com/ExodusMovement/exodus-hydra/issues/17280)) ([76e483c](https://github.com/ExodusMovement/exodus-hydra/commit/76e483cf8afa7035ce98279ae2ff80deb4ae6a50)), closes [#17278](https://github.com/ExodusMovement/exodus-hydra/issues/17278)

## [5.0.0-rc.98](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.97...@exodus/headless@5.0.0-rc.98) (2026-06-03)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.97](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.96...@exodus/headless@5.0.0-rc.97) (2026-06-03)

### ⚠ BREAKING CHANGES

- remove multi-seed support from wallet/keychain (#16379)

### Features

- **keychain:** expose needed exports at the root ([#16638](https://github.com/ExodusMovement/exodus-hydra/issues/16638)) ([30b1e96](https://github.com/ExodusMovement/exodus-hydra/commit/30b1e9644d476958f8a8c53e36a87dec3d27c7fb)), closes [#16361](https://github.com/ExodusMovement/exodus-hydra/issues/16361) [#16361](https://github.com/ExodusMovement/exodus-hydra/issues/16361)

### Code Refactoring

- remove multi-seed support from wallet/keychain ([#16379](https://github.com/ExodusMovement/exodus-hydra/issues/16379)) ([e63510f](https://github.com/ExodusMovement/exodus-hydra/commit/e63510f2b57b7bcb7704d993baf2e75d11edb3ad))

## [5.0.0-rc.96](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.95...@exodus/headless@5.0.0-rc.96) (2026-05-01)

### ⚠ BREAKING CHANGES

- @exodus/crypto-news-monitor package is removed.
  Consumers relying on the cryptoNews feature in the headless SDK
  must unregister it from their SDK build.

### Features

- feat: update locale in headless (#16268)

- chore: remove @exodus/crypto-news-monitor (#16128)

## [5.0.0-rc.95](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.94...@exodus/headless@5.0.0-rc.95) (2026-04-07)

### Bug Fixes

- fix(headless): forward restore-seed payload to port (BUG-001) (#15841)

## [5.0.0-rc.94](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.93...@exodus/headless@5.0.0-rc.94) (2026-03-11)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.93](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.92...@exodus/headless@5.0.0-rc.93) (2026-02-24)

### Features

- feat: migrate non-prod pricing domain to a.exodus-int.com (#15289)

## [5.0.0-rc.92](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.91...@exodus/headless@5.0.0-rc.92) (2026-02-16)

### Features

- feat(assets-feature): call start on plugin startup (#15042)

### Bug Fixes

- fix(headless): update assets-feature (#15276)

## [5.0.0-rc.91](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.90...@exodus/headless@5.0.0-rc.91) (2026-02-12)

### Bug Fixes

- fix headless tests for TraceId validation feature (#15185) (#15240)

## [5.0.0-rc.90](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.89...@exodus/headless@5.0.0-rc.90) (2026-02-04)

### Bug Fixes

- fix: clarify async behavior in Promise.all usage (#15059)

- fix: extend private fields fix to all toJSON objects (#15179)

- fix(ui-config): sync atoms in plugin instead of in atom definition (#14908)

## [5.0.0-rc.89](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.88...@exodus/headless@5.0.0-rc.89) (2025-12-02)

### Features

- feat: update all consumers to use safe strings for error namespaces (#14429)

### Bug Fixes

- fix(analytics): support both camelCase & kebab_case on `requireDefaultEventProperties` (#14494)

- fix: update NFT transaction sent status calculation (#14359)

## [5.0.0-rc.88](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.87...@exodus/headless@5.0.0-rc.88) (2025-10-24)

### Bug Fixes

- fix(headless): track and log error on migrateableFusion.load (#14211)

## [5.0.0-rc.87](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.86...@exodus/headless@5.0.0-rc.87) (2025-10-23)

### Bug Fixes

- fix(headless): dont wait fusion.load during migration (#14196)

## [5.0.0-rc.86](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.85...@exodus/headless@5.0.0-rc.86) (2025-09-26)

### ⚠ BREAKING CHANGES

- bump `@exodus/message-signer` to v3 (#13936)

### Features

- feat!: bump `@exodus/message-signer` to v3 (#13936)

## [5.0.0-rc.85](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.84...@exodus/headless@5.0.0-rc.85) (2025-09-23)

### Features

- feat: update wallet accounts in headless (#13904)

## [5.0.0-rc.84](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.83...@exodus/headless@5.0.0-rc.84) (2025-09-12)

### Features

- feat: updated asset-sources in headless (#13816)

## [5.0.0-rc.83](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.82...@exodus/headless@5.0.0-rc.83) (2025-09-05)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.82](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.81...@exodus/headless@5.0.0-rc.82) (2025-09-05)

### Features

- feat: rm unused keys arg to fusion.load (#13732)

## [5.0.0-rc.81](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.80...@exodus/headless@5.0.0-rc.81) (2025-09-04)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.80](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.79...@exodus/headless@5.0.0-rc.80) (2025-09-02)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.79](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.78...@exodus/headless@5.0.0-rc.79) (2025-08-29)

### Features

- feat: update wallet accounts in headless (#13718)

## [5.0.0-rc.78](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.77...@exodus/headless@5.0.0-rc.78) (2025-08-12)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.77](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.76...@exodus/headless@5.0.0-rc.77) (2025-08-08)

### Features

- feat(headless): bump assets feature (#13515)

## [5.0.0-rc.76](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.75...@exodus/headless@5.0.0-rc.76) (2025-07-18)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.75](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.74...@exodus/headless@5.0.0-rc.75) (2025-07-17)

### Features

- feat: lifecycle hook priority (#13200)

### Bug Fixes

- fix: don't require unlock for migrateableStorage (#13258)

## [5.0.0-rc.74](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.73...@exodus/headless@5.0.0-rc.74) (2025-07-11)

### Bug Fixes

- fix: add safe string for timeout error for reporting (#13185)

## [5.0.0-rc.73](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.72...@exodus/headless@5.0.0-rc.73) (2025-07-10)

### Bug Fixes

- fix: network status detection issue when offline to online transition (#13144)

## [5.0.0-rc.72](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.71...@exodus/headless@5.0.0-rc.72) (2025-07-10)

### Bug Fixes

- fix: remove timeout on setup migrations (#13169)

## [5.0.0-rc.71](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.70...@exodus/headless@5.0.0-rc.71) (2025-07-01)

### Features

- feat: bump error-tracking in headless (#13073)

## [5.0.0-rc.70](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.69...@exodus/headless@5.0.0-rc.70) (2025-06-30)

### Bug Fixes

- fix: prevent cumulative amount notifications after wallet restore (#12843)

## [5.0.0-rc.69](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.68...@exodus/headless@5.0.0-rc.69) (2025-06-16)

### Features

- feat: bump `@exodus/cached-sodium-encryptor` (#12373)

## [5.0.0-rc.68](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.67...@exodus/headless@5.0.0-rc.68) (2025-06-09)

### Bug Fixes

- fix: don't use npm: aliases for lodash (#12861)

## [5.0.0-rc.67](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.65...@exodus/headless@5.0.0-rc.67) (2025-06-03)

### Features

- feat: export Safe Reports when locked (#12670)

- feat: support Zod Nullable safe parsing (#12280)

- feat: switch headless to ESM (#12553)

### Bug Fixes

- fix: clear reporting race timeout on finish in headless (#12480)

- fix: update @exodus/errors (#12627)

## [5.0.0-rc.66](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.65...@exodus/headless@5.0.0-rc.66) (2025-05-09)

### Features

- feat: support Zod Nullable safe parsing (#12280)

## [5.0.0-rc.65](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.64...@exodus/headless@5.0.0-rc.65) (2025-05-07)

### Features

- feat: support Zod Records safe parsing (#12208)

## [5.0.0-rc.64](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.63...@exodus/headless@5.0.0-rc.64) (2025-04-14)

### Features

- feat: add minute granularity support for market history charts (#11984)

## [5.0.0-rc.63](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.62...@exodus/headless@5.0.0-rc.63) (2025-04-10)

### Bug Fixes

- fix: prevent losing private class fields in reporting API (#11987)

## [5.0.0-rc.62](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.61...@exodus/headless@5.0.0-rc.62) (2025-04-09)

### Features

- feat: bump `@exodus/remote-config` (#11981)

## [5.0.0-rc.61](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.60...@exodus/headless@5.0.0-rc.61) (2025-04-04)

### Bug Fixes

- fix: lodash and events imports (#11954)

## [5.0.0-rc.60](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.59...@exodus/headless@5.0.0-rc.60) (2025-04-02)

### Features

- feat: ensure Safe Errors in reporting API (#11944)

## [5.0.0-rc.59](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.58...@exodus/headless@5.0.0-rc.59) (2025-03-21)

### Features

- feat: accept `config.reporting` namespace (#11847)

## [5.0.0-rc.58](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.57...@exodus/headless@5.0.0-rc.58) (2025-03-19)

### Features

- feat: omit unvalidated properties in reporting (#11832)

### Bug Fixes

- fix: report schema (#11811)

- fix: report schema (#11820)

## [5.0.0-rc.57](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.56...@exodus/headless@5.0.0-rc.57) (2025-03-17)

### Features

- feat: store addresses for connected assets by account (#11780)

## [5.0.0-rc.56](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.55...@exodus/headless@5.0.0-rc.56) (2025-03-14)

### ⚠ BREAKING CHANGES

- always return promises from api methods (#11686)

### Features

- feat: deep alphabetize report (#11646)

### Bug Fixes

- fix!: always return promises from api methods (#11686)

## [5.0.0-rc.55](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.54...@exodus/headless@5.0.0-rc.55) (2025-03-05)

### Bug Fixes

- fix: bump bip32 (#11415)

## [5.0.0-rc.54](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.53...@exodus/headless@5.0.0-rc.54) (2025-02-27)

### Features

- feat: update @exodus/errors for latest SafeError (#11608)

## [5.0.0-rc.53](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.52...@exodus/headless@5.0.0-rc.53) (2025-02-21)

### Features

- feat(headless): update assets-feature to v7 (#11572)

## [5.0.0-rc.52](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.51...@exodus/headless@5.0.0-rc.52) (2025-02-21)

### Bug Fixes

- fix: skip exporting most reports if wallet doesn't exist (#11553)

## [5.0.0-rc.51](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.50...@exodus/headless@5.0.0-rc.51) (2025-02-17)

### Features

- feat: analytics report (#11454)

## [5.0.0-rc.50](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.49...@exodus/headless@5.0.0-rc.50) (2025-02-17)

- **headless:** bump rates-monitor ([#11467](https://github.com/ExodusMovement/exodus-hydra/issues/11467))

## [5.0.0-rc.49](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.48...@exodus/headless@5.0.0-rc.49) (2025-01-29)

### ⚠ BREAKING CHANGES

- **headless:** remove deprecated isMnemonicValid method (#11233)

### Features

- feat: add cached sodium encryptor to headless (#11198)

- feat(headless): add reporting ts types (#11229)

- feat(headless)!: remove deprecated isMnemonicValid method (#11233)

- feat(headless): type debug apis (#11235)

### Bug Fixes

- fix: optimize keychain operations (#11081)

## [5.0.0-rc.48](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.47...@exodus/headless@5.0.0-rc.48) (2025-01-16)

### Features

- feat(@exodus/headless): Update @exodus/rates-monitor, @exodus/pricing dependency version (#11112)

## [5.0.0-rc.47](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.46...@exodus/headless@5.0.0-rc.47) (2025-01-02)

### Features

- feat: bump assets-feature in sdk (#10935)

## [5.0.0-rc.46](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.45...@exodus/headless@5.0.0-rc.46) (2024-12-06)

### License

- license: re-license under MIT license (#10355)

## [5.0.0-rc.45](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.44...@exodus/headless@5.0.0-rc.45) (2024-11-13)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.44](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.43...@exodus/headless@5.0.0-rc.44) (2024-11-11)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.43](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.42...@exodus/headless@5.0.0-rc.43) (2024-11-08)

- **headless:** bump address-provider and public-key-provider ([#10377](https://github.com/ExodusMovement/exodus-hydra/issues/10377)) ([abc9381](https://github.com/ExodusMovement/exodus-hydra/commit/abc93811637727987dc358f577c5761d800a942c))

## [5.0.0-rc.42](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.41...@exodus/headless@5.0.0-rc.42) (2024-11-01)

### Bug Fixes

- **headless:** increase reporting timeout ([#10277](https://github.com/ExodusMovement/exodus-hydra/issues/10277)) ([dd62a09](https://github.com/ExodusMovement/exodus-hydra/commit/dd62a09e5b95bb99d44ebd0a3e976fe120593ee8))
- **referrals:** get kyc user data from correct property ([#10272](https://github.com/ExodusMovement/exodus-hydra/issues/10272)) ([de03778](https://github.com/ExodusMovement/exodus-hydra/commit/de0377823b064d29ebc98ad33eb6b16388cc4ae8))

## [5.0.0-rc.41](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.40...@exodus/headless@5.0.0-rc.41) (2024-10-31)

### Features

- **headless:** throw if both address cache and xpub mocks are enabled ([#10065](https://github.com/ExodusMovement/exodus-hydra/issues/10065)) ([220bb91](https://github.com/ExodusMovement/exodus-hydra/commit/220bb91cfc9deff3d28a045eccecb2afcd6ed325))
- **referrals:** add kyc token if missing and kyc user exists ([#10265](https://github.com/ExodusMovement/exodus-hydra/issues/10265)) ([89fb5d2](https://github.com/ExodusMovement/exodus-hydra/commit/89fb5d2a87e33646fb794ce22b919f513fd8f3d1))
- use wallet-accounts v17.0.1 in headless ([#10111](https://github.com/ExodusMovement/exodus-hydra/issues/10111)) ([0996153](https://github.com/ExodusMovement/exodus-hydra/commit/09961538441a94a075e05de3bc5b066ba6ade44e))

## [5.0.0-rc.40](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.39...@exodus/headless@5.0.0-rc.40) (2024-10-17)

### Features

- bump wallet-accounts in headless ([#10038](https://github.com/ExodusMovement/exodus-hydra/issues/10038)) ([326bba6](https://github.com/ExodusMovement/exodus-hydra/commit/326bba6a3093563db41c8ded93c8804dc3a512f2))

## [5.0.0-rc.39](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.38...@exodus/headless@5.0.0-rc.39) (2024-10-14)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.38](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.37...@exodus/headless@5.0.0-rc.38) (2024-10-10)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.37](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.36...@exodus/headless@5.0.0-rc.37) (2024-10-03)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.36](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.35...@exodus/headless@5.0.0-rc.36) (2024-10-03)

### Features

- add error tracking API types ([#9579](https://github.com/ExodusMovement/exodus-hydra/issues/9579)) ([317e40b](https://github.com/ExodusMovement/exodus-hydra/commit/317e40bde1007f7d192379ab390e3aed0a6ebd1a))
- **headless:** inject startup-counter redux slice ([#9615](https://github.com/ExodusMovement/exodus-hydra/issues/9615)) ([cef0696](https://github.com/ExodusMovement/exodus-hydra/commit/cef069678edb8b9518957c72a545757eb5c48bd9))
- use atoms v9 ([#9651](https://github.com/ExodusMovement/exodus-hydra/issues/9651)) ([524aa61](https://github.com/ExodusMovement/exodus-hydra/commit/524aa61f69c81e6ac00b2f94ea830688a105b3e4))

### Bug Fixes

- **types:** add application to ExodusApi union type ([#9404](https://github.com/ExodusMovement/exodus-hydra/issues/9404)) ([b2e4577](https://github.com/ExodusMovement/exodus-hydra/commit/b2e457752c9427d480a06b9d921d74b45752fa7d)), closes [#9405](https://github.com/ExodusMovement/exodus-hydra/issues/9405)
- **ui-config:** store syncable configs in storage ([#9581](https://github.com/ExodusMovement/exodus-hydra/issues/9581)) ([73b97d3](https://github.com/ExodusMovement/exodus-hydra/commit/73b97d392975b250aef35801f6acc658b72404ec))

## [5.0.0-rc.35](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.34...@exodus/headless@5.0.0-rc.35) (2024-09-23)

### Features

- add ability to ignore all sunset asset monitors ([#8875](https://github.com/ExodusMovement/exodus-hydra/issues/8875)) ([e7fafa4](https://github.com/ExodusMovement/exodus-hydra/commit/e7fafa437a17edd1aca2f430ce8cecfcd6088a72))
- allow supplying the wallet sdk as adapter to headless ([#9317](https://github.com/ExodusMovement/exodus-hydra/issues/9317)) ([de4dcca](https://github.com/ExodusMovement/exodus-hydra/commit/de4dccabd0126e28e5de08c946e60056eb9d149a))
- type dependency injection container ([#9398](https://github.com/ExodusMovement/exodus-hydra/issues/9398)) ([e347bfa](https://github.com/ExodusMovement/exodus-hydra/commit/e347bfaf210751fcfb62600f276402eb7fdce46d))

### Bug Fixes

- **headless:** bump @exodus/application ([#9230](https://github.com/ExodusMovement/exodus-hydra/issues/9230)) ([819597b](https://github.com/ExodusMovement/exodus-hydra/commit/819597b2042c5677651bf81f16d04b806bcfadec))

## [5.0.0-rc.34](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.32...@exodus/headless@5.0.0-rc.34) (2024-09-09)

### Features

- **headless:** move headless-ui plugin alongside others ([#8971](https://github.com/ExodusMovement/exodus-hydra/issues/8971)) ([4a5c72c](https://github.com/ExodusMovement/exodus-hydra/commit/4a5c72cd2271e835080e84be14d3a49364e43f3a))
- **headless:** clear headless-ui storage ([#8964](https://github.com/ExodusMovement/exodus-hydra/issues/8964)) ([5840128](https://github.com/ExodusMovement/exodus-hydra/commit/5840128c8d626278db51c4d06da33315603f3dc0))
- implement headless redux IOC ([#8857](https://github.com/ExodusMovement/exodus-hydra/issues/8857)) ([8520a07](https://github.com/ExodusMovement/exodus-hydra/commit/8520a07ba7d83db12051ad713fafbe00ad14ee13))

## [5.0.0-rc.33](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.32...@exodus/headless@5.0.0-rc.33) (2024-09-09)

### Features

- implement headless redux IOC ([#8857](https://github.com/ExodusMovement/exodus-hydra/issues/8857)) ([8520a07](https://github.com/ExodusMovement/exodus-hydra/commit/8520a07ba7d83db12051ad713fafbe00ad14ee13))

## [5.0.0-rc.32](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.31...@exodus/headless@5.0.0-rc.32) (2024-09-04)

### Bug Fixes

- required vs optional config ([#7987](https://github.com/ExodusMovement/exodus-hydra/issues/7987)) ([d9b5db1](https://github.com/ExodusMovement/exodus-hydra/commit/d9b5db1325d009a4970890f017736be04d086fe9))

## [5.0.0-rc.31](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.30...@exodus/headless@5.0.0-rc.31) (2024-08-26)

### Bug Fixes

- conditional customTokensMonitor creation ([#8269](https://github.com/ExodusMovement/exodus-hydra/issues/8269)) ([622bca7](https://github.com/ExodusMovement/exodus-hydra/commit/622bca7ae230ae302e9589ac00f3f7c8d5809a79))

## [5.0.0-rc.30](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.29...@exodus/headless@5.0.0-rc.30) (2024-08-12)

### Features

- **headless:** pass error tracking config ([#8328](https://github.com/ExodusMovement/exodus-hydra/issues/8328)) ([00d25c7](https://github.com/ExodusMovement/exodus-hydra/commit/00d25c794231565988e90ba3c5e1aba41159caba))

## [5.0.0-rc.29](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.28...@exodus/headless@5.0.0-rc.29) (2024-08-06)

### Features

- move passphrase-cache to application feature ([#8213](https://github.com/ExodusMovement/exodus-hydra/issues/8213)) ([8b6cbf0](https://github.com/ExodusMovement/exodus-hydra/commit/8b6cbf02089cf6183767061757190fe7fc396262))

## [5.0.0-rc.28](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.27...@exodus/headless@5.0.0-rc.28) (2024-07-29)

### Features

- **headless:** add timeout log for plugin methods ([#8044](https://github.com/ExodusMovement/exodus-hydra/issues/8044)) ([1fb051f](https://github.com/ExodusMovement/exodus-hydra/commit/1fb051fcb0478b7a3278efe8922339984fda0539))

## [5.0.0-rc.27](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.26...@exodus/headless@5.0.0-rc.27) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [5.0.0-rc.26](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.25...@exodus/headless@5.0.0-rc.26) (2024-07-22)

- update address-provider version to v12.0.0 and updates its usage. config structure has not changed.

## [5.0.0-rc.25](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.24...@exodus/headless@5.0.0-rc.25) (2024-07-18)

### Features

- **headless:** add txlog monitors feature ([#7879](https://github.com/ExodusMovement/exodus-hydra/issues/7879)) ([cc5eaf4](https://github.com/ExodusMovement/exodus-hydra/commit/cc5eaf4fa46b2c1fe29bc4fd485c5adf724739a1))

## [5.0.0-rc.24](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.23...@exodus/headless@5.0.0-rc.24) (2024-07-18)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.23](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.22...@exodus/headless@5.0.0-rc.23) (2024-07-17)

### Features

- chainable ioc methods to infer types of external features ([#7892](https://github.com/ExodusMovement/exodus-hydra/issues/7892)) ([213e3ab](https://github.com/ExodusMovement/exodus-hydra/commit/213e3ab064cb5796a581b78c590b7c22246b8219))

## [5.0.0-rc.22](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.21...@exodus/headless@5.0.0-rc.22) (2024-07-16)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.21](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.20...@exodus/headless@5.0.0-rc.21) (2024-07-16)

### Bug Fixes

- use key identifier with enumerable derivation path ([#7854](https://github.com/ExodusMovement/exodus-hydra/issues/7854)) ([afd9653](https://github.com/ExodusMovement/exodus-hydra/commit/afd96533198a870568a83c4ecf03ead17d7797c1))

## [5.0.0-rc.20](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.19...@exodus/headless@5.0.0-rc.20) (2024-07-12)

### Features

- bump @exodus/error-tracking in headless ([#7824](https://github.com/ExodusMovement/exodus-hydra/issues/7824)) ([8e247f7](https://github.com/ExodusMovement/exodus-hydra/commit/8e247f7111bf847f6b06c0305be1f60f0061a9a2))

## [5.0.0-rc.19](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.18...@exodus/headless@5.0.0-rc.19) (2024-07-12)

### Features

- add errorTracking feature to sdk ([#7670](https://github.com/ExodusMovement/exodus-hydra/issues/7670)) ([34dbc5c](https://github.com/ExodusMovement/exodus-hydra/commit/34dbc5c1f0b94ef4213dfaec788790c475eb962c)), closes [#7708](https://github.com/ExodusMovement/exodus-hydra/issues/7708)

## [5.0.0-rc.18](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.17...@exodus/headless@5.0.0-rc.18) (2024-07-12)

### Features

- bump @exodus/assets in headless pkg ([#7802](https://github.com/ExodusMovement/exodus-hydra/issues/7802)) ([5a67601](https://github.com/ExodusMovement/exodus-hydra/commit/5a67601cfd72a6b76aec2abc3cf0d8212d80edca))

### Bug Fixes

- update referrals config key ([#7666](https://github.com/ExodusMovement/exodus-hydra/issues/7666)) ([17fd92a](https://github.com/ExodusMovement/exodus-hydra/commit/17fd92ab4c95757c4fbbd26b8bb7a4cf6fed87d8))

## [5.0.0-rc.17](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.16...@exodus/headless@5.0.0-rc.17) (2024-07-03)

### Features

- allow subscribing to when a new seed is done restoring ([#7565](https://github.com/ExodusMovement/exodus-hydra/issues/7565)) ([1c9464e](https://github.com/ExodusMovement/exodus-hydra/commit/1c9464e8a9e1aafb6a9ebb5e9567ab33de6f2e33))
- log reporting duration per node ([#7574](https://github.com/ExodusMovement/exodus-hydra/issues/7574)) ([26ba1cb](https://github.com/ExodusMovement/exodus-hydra/commit/26ba1cbb8281072289e99b9ebdd26a940f23d605))

### Bug Fixes

- headless test ([#7476](https://github.com/ExodusMovement/exodus-hydra/issues/7476)) ([a901f32](https://github.com/ExodusMovement/exodus-hydra/commit/a901f32c0e9b5f23b04a322f4904a03b1d18f694))

## [5.0.0-rc.16](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.15...@exodus/headless@5.0.0-rc.16) (2024-06-25)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.15](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.14...@exodus/headless@5.0.0-rc.15) (2024-06-24)

**Note:** Version bump only for package @exodus/headless

### Features

- add header handling per domain ([#7439](https://github.com/ExodusMovement/exodus-hydra/issues/7439)) ([7c45192](https://github.com/ExodusMovement/exodus-hydra/commit/7c451924901bd118765bea8bc7e1bb6f8bf1b5f5))

## [5.0.0-rc.14](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.13...@exodus/headless@5.0.0-rc.14) (2024-06-19)

### Bug Fixes

- get kyc api-version && url from remote-config ([#7320](https://github.com/ExodusMovement/exodus-hydra/issues/7320)) ([5d22b13](https://github.com/ExodusMovement/exodus-hydra/commit/5d22b13e1c8d5e265f1f93498de7d83be25924ee))
- revert to use legacy kyc ([#7294](https://github.com/ExodusMovement/exodus-hydra/issues/7294)) ([6b52bcc](https://github.com/ExodusMovement/exodus-hydra/commit/6b52bcc1aa1ed1f1553403d64bb1e3f209be72a6))
- chore: bump wallet-accounts in headless ([#7431](https://github.com/ExodusMovement/exodus-hydra/issues/7431)) ([d39d9cf](https://github.com/ExodusMovement/exodus-hydra/commit/ad94a2948ffe03aee9c86d3acc6a15e57d39d9cf))

## [5.0.0-rc.13](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.12...@exodus/headless@5.0.0-rc.13) (2024-06-04)

### Bug Fixes

- use updated api to persist referral info ([#7224](https://github.com/ExodusMovement/exodus-hydra/issues/7224)) ([4a9906a](https://github.com/ExodusMovement/exodus-hydra/commit/4a9906a8a1746a76fb6dbfd574c4c48865c463c1)), closes [#7225](https://github.com/ExodusMovement/exodus-hydra/issues/7225)

## [5.0.0-rc.12](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.11...@exodus/headless@5.0.0-rc.12) (2024-05-29)

### Features

- export `ApplicationWalletApi` type ([#7189](https://github.com/ExodusMovement/exodus-hydra/issues/7189)) ([3aced97](https://github.com/ExodusMovement/exodus-hydra/commit/3aced9749447cca0ebdc1824770eb8a0711f7d65))

### Bug Fixes

- await clearing personal notes storage ([#7055](https://github.com/ExodusMovement/exodus-hydra/issues/7055)) ([5522284](https://github.com/ExodusMovement/exodus-hydra/commit/5522284ccc3db4bf837a3ff752234396d10d8bce))

## [5.0.0-rc.11](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.10...@exodus/headless@5.0.0-rc.11) (2024-05-28)

### Bug Fixes

- set walletAccount defaultLabel in migration ([#7134](https://github.com/ExodusMovement/exodus-hydra/issues/7134)) ([3a24900](https://github.com/ExodusMovement/exodus-hydra/commit/3a24900e000af929e34f094fd4406e39b48c58dc))

## [5.0.0-rc.10](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.9...@exodus/headless@5.0.0-rc.10) (2024-05-22)

### ⚠ BREAKING CHANGES

- update kyc server url and endpoints (#6906)

### Features

- addressProvider.getDefaultPurpose ([#6910](https://github.com/ExodusMovement/exodus-hydra/issues/6910)) ([533a105](https://github.com/ExodusMovement/exodus-hydra/commit/533a105af69fabb690e2c0c5fd4b3a21a2500526))
- include assetSources feature in headless by default ([#7029](https://github.com/ExodusMovement/exodus-hydra/issues/7029)) ([7a9321e](https://github.com/ExodusMovement/exodus-hydra/commit/7a9321ef8503ecaf4bd126f5620720a520a5eda8))
- update analytics in headless to kill keychain-atoms ([#7052](https://github.com/ExodusMovement/exodus-hydra/issues/7052)) ([c77e7fb](https://github.com/ExodusMovement/exodus-hydra/commit/c77e7fbabcd71ff70c69ce4057312b58b3cf2f77))

### Bug Fixes

- atoms should not hit storage after first read or write ([#6834](https://github.com/ExodusMovement/exodus-hydra/issues/6834)) ([63e23f1](https://github.com/ExodusMovement/exodus-hydra/commit/63e23f1f0bf33732f67b70feb9e95e854a8fd90e))
- improve perf of onAssetsSynced ([#6893](https://github.com/ExodusMovement/exodus-hydra/issues/6893)) ([3a7ce3a](https://github.com/ExodusMovement/exodus-hydra/commit/3a7ce3a28e3a2890118f7f1702120136c2f6fff8))
- remove `compatibilityMode` from flagsStorage ([#7039](https://github.com/ExodusMovement/exodus-hydra/issues/7039)) ([50f5a7d](https://github.com/ExodusMovement/exodus-hydra/commit/50f5a7d48e039c1629cba6b64d0c952b86cdda3c))
- update kyc server url and endpoints ([#6906](https://github.com/ExodusMovement/exodus-hydra/issues/6906)) ([485cf5b](https://github.com/ExodusMovement/exodus-hydra/commit/485cf5bc3abc0cfa65b106c0f8af1ddb21f026f6))

## [5.0.0-rc.9](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.8...@exodus/headless@5.0.0-rc.9) (2024-05-08)

### Features

- **announcements:** add shownForcedAnnouncement ([#6797](https://github.com/ExodusMovement/exodus-hydra/issues/6797)) ([3af46d1](https://github.com/ExodusMovement/exodus-hydra/commit/3af46d196abdb03885091c03c9e8c86ced500193))

## [5.0.0-rc.8](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.7...@exodus/headless@5.0.0-rc.8) (2024-05-06)

### Features

- always pass config to features ([#6820](https://github.com/ExodusMovement/exodus-hydra/issues/6820)) ([656501d](https://github.com/ExodusMovement/exodus-hydra/commit/656501dc47948bf055decfed3a404bc92170532b))

### Bug Fixes

- `createExodus` return type ([#6739](https://github.com/ExodusMovement/exodus-hydra/issues/6739)) ([efa2d18](https://github.com/ExodusMovement/exodus-hydra/commit/efa2d18b60a60f625223515f38b065d0cb6b3827))

## [5.0.0-rc.7](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.6...@exodus/headless@5.0.0-rc.7) (2024-04-29)

### Features

- add key-viewer to export encoded private keys ([#6713](https://github.com/ExodusMovement/exodus-hydra/issues/6713)) ([272a0cb](https://github.com/ExodusMovement/exodus-hydra/commit/272a0cb23cd5d76df801d661d16b0238b301e88c))

## [5.0.0-rc.6](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.5...@exodus/headless@5.0.0-rc.6) (2024-04-26)

**Note:** Version bump only for package @exodus/headless

## [5.0.0-rc.5](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.3...@exodus/headless@5.0.0-rc.5) (2024-04-26)

### Features

- add keychain api types ([#6679](https://github.com/ExodusMovement/exodus-hydra/issues/6679)) ([57d1bfc](https://github.com/ExodusMovement/exodus-hydra/commit/57d1bfcd6d98c5ec13a5801a2172e558fb4c3e1e))

## [5.0.0-rc.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.3...@exodus/headless@5.0.0-rc.4) (2024-04-25)

### Features

- add keychain api types ([#6679](https://github.com/ExodusMovement/exodus-hydra/issues/6679)) ([57d1bfc](https://github.com/ExodusMovement/exodus-hydra/commit/57d1bfcd6d98c5ec13a5801a2172e558fb4c3e1e))

## [5.0.0-rc.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.2...@exodus/headless@5.0.0-rc.3) (2024-04-24)

### Features

- **referrals:** adds new referral selectors ([#6525](https://github.com/ExodusMovement/exodus-hydra/issues/6525)) ([3eae2f7](https://github.com/ExodusMovement/exodus-hydra/commit/3eae2f7a4c468b5d8d5c0fa3608d3dc2ff7746fc))

## [5.0.0-rc.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.1...@exodus/headless@5.0.0-rc.2) (2024-04-23)

### Features

- add wallet accounts & address provider api types ([#6593](https://github.com/ExodusMovement/exodus-hydra/issues/6593)) ([16c2c95](https://github.com/ExodusMovement/exodus-hydra/commit/16c2c9513b8c5caa46570102d313df168b56586f))
- merge api namespaces ([#6575](https://github.com/ExodusMovement/exodus-hydra/issues/6575)) ([b18f99e](https://github.com/ExodusMovement/exodus-hydra/commit/b18f99eb762170732b5f12dd7fb996d203b192bb))
- type headless api ([#6583](https://github.com/ExodusMovement/exodus-hydra/issues/6583)) ([0a6d67f](https://github.com/ExodusMovement/exodus-hydra/commit/0a6d67fee1a0f115fb72e1f57c6ee5068d8f7345))
- type remaining API methods shipped with headless ([#6619](https://github.com/ExodusMovement/exodus-hydra/issues/6619)) ([d1ec08e](https://github.com/ExodusMovement/exodus-hydra/commit/d1ec08e695f0df2c9e63b01169c746ef872fe541))

## [5.0.0-rc.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@5.0.0-rc.0...@exodus/headless@5.0.0-rc.1) (2024-04-17)

### Features

- enable messageSigner in headless ([#6541](https://github.com/ExodusMovement/exodus-hydra/issues/6541)) ([65ad13e](https://github.com/ExodusMovement/exodus-hydra/commit/65ad13eb448c44309cefc08f0c1d1ea11574598c))
- support zero-conf for feature-flags ([#6508](https://github.com/ExodusMovement/exodus-hydra/issues/6508)) ([7896975](https://github.com/ExodusMovement/exodus-hydra/commit/78969752297b4bf6f44f623fb2fdd00a048c509c))

## [5.0.0-rc.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@4.0.1...@exodus/headless@5.0.0-rc.0) (2024-04-15)

### ⚠ BREAKING CHANGES

- accept port via adapters (#6362)
- assets balance fields (#5933)

### Features

- accept port via adapters ([#6362](https://github.com/ExodusMovement/exodus-hydra/issues/6362)) ([8c5619a](https://github.com/ExodusMovement/exodus-hydra/commit/8c5619a11a63a8eda5a193e1cd5242696a480cd2))
- assets balance fields ([#5933](https://github.com/ExodusMovement/exodus-hydra/issues/5933)) ([000eb65](https://github.com/ExodusMovement/exodus-hydra/commit/000eb653d9424b2a427f087009a2cc0dd5d0b3ea))
- pass through restartOptions in application.delete ([#6223](https://github.com/ExodusMovement/exodus-hydra/issues/6223)) ([db700d0](https://github.com/ExodusMovement/exodus-hydra/commit/db700d0f19c9437e2a4612df4f5b11eec2e20751))
- update default wallet account with mode and seed id ([#6091](https://github.com/ExodusMovement/exodus-hydra/issues/6091)) ([311061f](https://github.com/ExodusMovement/exodus-hydra/commit/311061fea6b6fb5bfea6bb8992ae01fa475f50d1))

### Bug Fixes

- kyc test setup ([#6256](https://github.com/ExodusMovement/exodus-hydra/issues/6256)) ([694dd5c](https://github.com/ExodusMovement/exodus-hydra/commit/694dd5cc70f369b56b5b197b405dccfec18baa34))

## [4.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@4.0.0...@exodus/headless@4.0.1) (2024-03-11)

**Note:** Version bump only for package @exodus/headless

## [4.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@3.2.0...@exodus/headless@4.0.0) (2024-03-08)

### ⚠ BREAKING CHANGES

- multi-seed headless (#5779)

### Features

- application lifecycle hook addSeed ([#5838](https://github.com/ExodusMovement/exodus-hydra/issues/5838)) ([3c58290](https://github.com/ExodusMovement/exodus-hydra/commit/3c58290ec54ef3943bb502048c9719576ac9bbcf))
- compatiblity mode migration ([#5809](https://github.com/ExodusMovement/exodus-hydra/issues/5809)) ([a627c5f](https://github.com/ExodusMovement/exodus-hydra/commit/a627c5fdef6d8dce29db2f3ca9f8a5dcb91a3246))
- migration to add `seedId` to exodus wallet accounts ([#5782](https://github.com/ExodusMovement/exodus-hydra/issues/5782)) ([7670a39](https://github.com/ExodusMovement/exodus-hydra/commit/7670a392a80420d354979548db521e9c3d29c8dc))
- multi-seed headless ([#5779](https://github.com/ExodusMovement/exodus-hydra/issues/5779)) ([1690777](https://github.com/ExodusMovement/exodus-hydra/commit/1690777c87f792dfdb55422fc8df7874811eeda9))
- multi-seed migration on an unencrypted storage ([#6031](https://github.com/ExodusMovement/exodus-hydra/issues/6031)) ([91bfb8b](https://github.com/ExodusMovement/exodus-hydra/commit/91bfb8b562895d0a4d6a920482be38ac2dfb8e2c))

### Bug Fixes

- do not assume analytics to be registered ([#5757](https://github.com/ExodusMovement/exodus-hydra/issues/5757)) ([10a6c09](https://github.com/ExodusMovement/exodus-hydra/commit/10a6c0977ed3856a7f807faebb13ac65fbfb5c8f))
- set isBackup flag on restore after clear ([#5840](https://github.com/ExodusMovement/exodus-hydra/issues/5840)) ([eda5c05](https://github.com/ExodusMovement/exodus-hydra/commit/eda5c05ef74a46ee044a858909545c68cb21abbb))

## [3.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@3.1.2...@exodus/headless@3.2.0) (2024-02-14)

### Features

- add public key provider ([#5659](https://github.com/ExodusMovement/exodus-hydra/issues/5659)) ([b972507](https://github.com/ExodusMovement/exodus-hydra/commit/b972507d7ad7c998f37f15a716deee0901e68174))
- enabled-assets to v10.1.0 ([#5708](https://github.com/ExodusMovement/exodus-hydra/issues/5708)) ([cf484fa](https://github.com/ExodusMovement/exodus-hydra/commit/cf484fad2695a9cb4575edc0050ed604cc6235ac))

## [3.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@3.1.1...@exodus/headless@3.1.2) (2024-02-02)

**Note:** Version bump only for package @exodus/headless

## [3.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@3.1.0...@exodus/headless@3.1.1) (2024-01-29)

### Bug Fixes

- **headless:** lockedAtom writes ([#5555](https://github.com/ExodusMovement/exodus-hydra/issues/5555)) ([aa24ca0](https://github.com/ExodusMovement/exodus-hydra/commit/aa24ca03d07e5b47ef2d1bd08de22a569496c6a2))

## [3.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@3.0.0...@exodus/headless@3.1.0) (2024-01-27)

### Features

- catch assets synced hook ([#5537](https://github.com/ExodusMovement/exodus-hydra/issues/5537)) ([b811d8d](https://github.com/ExodusMovement/exodus-hydra/commit/b811d8de338ae2c10b2900c68b15e931b6a8e740))
- **geolocation:** update handler to use v3 with App-Name and App-Version ([#5529](https://github.com/ExodusMovement/exodus-hydra/issues/5529)) ([2a12c3e](https://github.com/ExodusMovement/exodus-hydra/commit/2a12c3e8568af4cdf689815ec7e70d2580ae9a6c))

## [3.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.4.0...@exodus/headless@3.0.0) (2024-01-25)

### ⚠ BREAKING CHANGES

- make wallet application agnostic (#5469)

### Features

- make wallet application agnostic ([#5469](https://github.com/ExodusMovement/exodus-hydra/issues/5469)) ([5edce20](https://github.com/ExodusMovement/exodus-hydra/commit/5edce206e12d35a6acdccd597bc52352772ed9c3))

## [2.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.3.0...@exodus/headless@2.4.0) (2024-01-24)

### Features

- **headless:** build analytics default properties ([#5441](https://github.com/ExodusMovement/exodus-hydra/issues/5441)) ([66efbb2](https://github.com/ExodusMovement/exodus-hydra/commit/66efbb225eda2826ee5cbed169b009501bcdc639))

### Bug Fixes

- **headless:** bump @exodus/geolocation major version ([#5500](https://github.com/ExodusMovement/exodus-hydra/issues/5500)) ([27ea226](https://github.com/ExodusMovement/exodus-hydra/commit/27ea22654721f628e9995a16e60d5c946173c0e0))
- **headless:** do not return debug namespace when not in debug mode ([#5463](https://github.com/ExodusMovement/exodus-hydra/issues/5463)) ([91c7481](https://github.com/ExodusMovement/exodus-hydra/commit/91c7481ea97ae775f44630956f47aace743d132d))

## [2.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.2.2...@exodus/headless@2.3.0) (2024-01-15)

### Features

- **headless:** add analytics plugin ([#5402](https://github.com/ExodusMovement/exodus-hydra/issues/5402)) ([2ffd24b](https://github.com/ExodusMovement/exodus-hydra/commit/2ffd24b937cda8f5ba233d7796de7b5b5367b704))

## [2.2.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.2.1...@exodus/headless@2.2.2) (2024-01-12)

### Bug Fixes

- revert "fix(nfts): monitor uses availableAssets" ([#5371](https://github.com/ExodusMovement/exodus-hydra/issues/5371)) ([30f552d](https://github.com/ExodusMovement/exodus-hydra/commit/30f552dd54a27e2fe9b7cc8ac84feb4c26b23531))

## [2.2.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.2.0...@exodus/headless@2.2.1) (2024-01-12)

### Bug Fixes

- **nfts:** monitor uses availableAssets ([#5297](https://github.com/ExodusMovement/exodus-hydra/issues/5297)) ([383e51f](https://github.com/ExodusMovement/exodus-hydra/commit/383e51f5717217477e0dfd680d115152a2bdf62d))

## [2.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.1.0...@exodus/headless@2.2.0) (2024-01-09)

### Features

- add `autoEnableAssetsPlugin` to enabled-assets ([#5272](https://github.com/ExodusMovement/exodus-hydra/issues/5272)) ([92896c4](https://github.com/ExodusMovement/exodus-hydra/commit/92896c47e445c101ed10121614cea43b5b4350b3))
- **address-provider:** debug node ([#5126](https://github.com/ExodusMovement/exodus-hydra/issues/5126)) ([4ac0312](https://github.com/ExodusMovement/exodus-hydra/commit/4ac0312c7e5a3022a2b0be27f6621e26509fcf08))
- **nfts:** store nfts and txs in atoms ([#5227](https://github.com/ExodusMovement/exodus-hydra/issues/5227)) ([b94cf12](https://github.com/ExodusMovement/exodus-hydra/commit/b94cf12f2d980afa70f242b863964f0864a2b89e))

### Bug Fixes

- **headless:** missed private function ([#5266](https://github.com/ExodusMovement/exodus-hydra/issues/5266)) ([c44abcb](https://github.com/ExodusMovement/exodus-hydra/commit/c44abcbd3f0fc2e9bffd86484246c891535b66d4))
- run preprocessors on all nodes ([#5154](https://github.com/ExodusMovement/exodus-hydra/issues/5154)) ([b36b481](https://github.com/ExodusMovement/exodus-hydra/commit/b36b4810af04233acf33911dd6013f7be17ac7b8))

## [2.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0...@exodus/headless@2.1.0) (2023-12-18)

### Features

- add geolocation debug api ([#5000](https://github.com/ExodusMovement/exodus-hydra/issues/5000)) ([63f7420](https://github.com/ExodusMovement/exodus-hydra/commit/63f7420ac9f2dee98702691d382e6561310f31cc))
- **debug:** add clear and restart methods ([#5109](https://github.com/ExodusMovement/exodus-hydra/issues/5109)) ([77170cf](https://github.com/ExodusMovement/exodus-hydra/commit/77170cf42c261f18269f0d2de3091f7db752af2e))
- filesystem feature ([#5058](https://github.com/ExodusMovement/exodus-hydra/issues/5058)) ([1d3d85d](https://github.com/ExodusMovement/exodus-hydra/commit/1d3d85dc2e200954230305a0a6c0e36f35c79db2))
- **headless:** pass debug flag instead of using env build ([#5087](https://github.com/ExodusMovement/exodus-hydra/issues/5087)) ([f5be292](https://github.com/ExodusMovement/exodus-hydra/commit/f5be292047781c808173df377eaa43e590350a2e))
- **headless:** use debugger preprocessor ([#5088](https://github.com/ExodusMovement/exodus-hydra/issues/5088)) ([7e15717](https://github.com/ExodusMovement/exodus-hydra/commit/7e15717cb18dfa169e668bcdce6cde9a412c321d))

## [2.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.149...@exodus/headless@2.0.0) (2023-12-15)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.149](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.148...@exodus/headless@2.0.0-alpha.149) (2023-12-13)

### Features

- add debug apis (dev only) ([#4992](https://github.com/ExodusMovement/exodus-hydra/issues/4992)) ([022c0aa](https://github.com/ExodusMovement/exodus-hydra/commit/022c0aabb66bc99243fdeb78e8d8eb47413974c8))

## [2.0.0-alpha.148](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.147...@exodus/headless@2.0.0-alpha.148) (2023-12-12)

### Features

- add startup-counter feature ([#4870](https://github.com/ExodusMovement/exodus-hydra/issues/4870)) ([e2a1c18](https://github.com/ExodusMovement/exodus-hydra/commit/e2a1c18922de3cddf69fb7840712fc2bfdac687a))
- allow force restore ([#4953](https://github.com/ExodusMovement/exodus-hydra/issues/4953)) ([10d5e06](https://github.com/ExodusMovement/exodus-hydra/commit/10d5e06b00830fcdfe3c66698bbd729fbd8b3efe))
- assign feature id as namespace ([#4962](https://github.com/ExodusMovement/exodus-hydra/issues/4962)) ([8af7ce4](https://github.com/ExodusMovement/exodus-hydra/commit/8af7ce4dbcc058d01966be85dc1aa53a4a65a488))

## [2.0.0-alpha.147](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.146...@exodus/headless@2.0.0-alpha.147) (2023-12-04)

### Features

- compute feature-is-enabled in geolocation ([#4939](https://github.com/ExodusMovement/exodus-hydra/issues/4939)) ([3a9bac6](https://github.com/ExodusMovement/exodus-hydra/commit/3a9bac6f1b3116f2849ca74ffae6be454e590acb)), closes [#4941](https://github.com/ExodusMovement/exodus-hydra/issues/4941)

## [2.0.0-alpha.146](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.145...@exodus/headless@2.0.0-alpha.146) (2023-11-30)

### Features

- make passphrase cache optional ([#4915](https://github.com/ExodusMovement/exodus-hydra/issues/4915)) ([1a5738b](https://github.com/ExodusMovement/exodus-hydra/commit/1a5738b830e200012d271ff5553e5985dd3ffe7c))

## [2.0.0-alpha.145](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.144...@exodus/headless@2.0.0-alpha.145) (2023-11-23)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.144](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.143...@exodus/headless@2.0.0-alpha.144) (2023-11-23)

### Features

- add public key store to headless ([#4852](https://github.com/ExodusMovement/exodus-hydra/issues/4852)) ([c003055](https://github.com/ExodusMovement/exodus-hydra/commit/c0030555487e95aadb9bae78710d85cc1496febd))

## [2.0.0-alpha.143](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.142...@exodus/headless@2.0.0-alpha.143) (2023-11-22)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.142](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.141...@exodus/headless@2.0.0-alpha.142) (2023-11-21)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.141](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.140...@exodus/headless@2.0.0-alpha.141) (2023-11-20)

### Features

- addressProvider api improvements ([#4804](https://github.com/ExodusMovement/exodus-hydra/issues/4804)) ([4221e07](https://github.com/ExodusMovement/exodus-hydra/commit/4221e07e54955740ae352c69444d80a77741ed0b))
- expand hardware public keys api in `walletAccounts` ([#4723](https://github.com/ExodusMovement/exodus-hydra/issues/4723)) ([fd40db8](https://github.com/ExodusMovement/exodus-hydra/commit/fd40db84fb5b92505037823e170b53563502de01))

### Bug Fixes

- zero balance after send is ignore ([#4725](https://github.com/ExodusMovement/exodus-hydra/issues/4725)) ([56c5d35](https://github.com/ExodusMovement/exodus-hydra/commit/56c5d35ca1643e869c112d0166df036ec988088f))

## [2.0.0-alpha.140](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.139...@exodus/headless@2.0.0-alpha.140) (2023-10-25)

### Features

- **headless:** unlock migrateable storage ([#4561](https://github.com/ExodusMovement/exodus-hydra/issues/4561)) ([6d726a4](https://github.com/ExodusMovement/exodus-hydra/commit/6d726a4de678fd19f4742d431d67148d6f150573))

## [2.0.0-alpha.139](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.138...@exodus/headless@2.0.0-alpha.139) (2023-10-25)

### Features

- **reporting:** don't wait for long-running exports ([#4549](https://github.com/ExodusMovement/exodus-hydra/issues/4549)) ([c1568a5](https://github.com/ExodusMovement/exodus-hydra/commit/c1568a5e5c53b7eb7469aceac19a7bedbc265d45))

### Bug Fixes

- headless migrations ([#4568](https://github.com/ExodusMovement/exodus-hydra/issues/4568)) ([610a3a4](https://github.com/ExodusMovement/exodus-hydra/commit/610a3a4ada3124f8aba5d177274db7c05c86fc7e))

## [2.0.0-alpha.138](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.137...@exodus/headless@2.0.0-alpha.138) (2023-10-20)

### Bug Fixes

- import from atoms index ([#4508](https://github.com/ExodusMovement/exodus-hydra/issues/4508)) ([923fb99](https://github.com/ExodusMovement/exodus-hydra/commit/923fb992328b63e45401c78176b5a6ef7b666eee))

## [2.0.0-alpha.137](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.136...@exodus/headless@2.0.0-alpha.137) (2023-10-18)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.136](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.135...@exodus/headless@2.0.0-alpha.136) (2023-10-17)

### ⚠ BREAKING CHANGES

- don't expect fusion as adapter (#4443)

### Features

- clear assets feature in plugin ([#4444](https://github.com/ExodusMovement/exodus-hydra/issues/4444)) ([ac5442d](https://github.com/ExodusMovement/exodus-hydra/commit/ac5442d30ead24260f10f336497fbc745ff66e17))
- don't expect fusion as adapter ([#4443](https://github.com/ExodusMovement/exodus-hydra/issues/4443)) ([fc7a886](https://github.com/ExodusMovement/exodus-hydra/commit/fc7a8861a1d5a50cae3ceb04570731b1d11c3820))

## [2.0.0-alpha.135](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.134...@exodus/headless@2.0.0-alpha.135) (2023-10-16)

### Bug Fixes

- headless test config ([#4399](https://github.com/ExodusMovement/exodus-hydra/issues/4399)) ([27618df](https://github.com/ExodusMovement/exodus-hydra/commit/27618df282becfb07e25759d7e870c1ce9cc6331))

## [2.0.0-alpha.134](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.133...@exodus/headless@2.0.0-alpha.134) (2023-10-05)

### Features

- **ui-config:** do not emit using atom id ([#4342](https://github.com/ExodusMovement/exodus-hydra/issues/4342)) ([df9d7b6](https://github.com/ExodusMovement/exodus-hydra/commit/df9d7b67bbca1c351128afd2e7a76a718dd71a79))
- use transaction signer ([#3751](https://github.com/ExodusMovement/exodus-hydra/issues/3751)) ([0e60e89](https://github.com/ExodusMovement/exodus-hydra/commit/0e60e8963a799435c5528f596447813b9e012ead))

## [2.0.0-alpha.133](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.132...@exodus/headless@2.0.0-alpha.133) (2023-10-04)

### Features

- clear storage in parallel ([#4314](https://github.com/ExodusMovement/exodus-hydra/issues/4314)) ([e035d9f](https://github.com/ExodusMovement/exodus-hydra/commit/e035d9f082af16e1aad57348f4011fd4f077929d))
- **remote-config:** redux module ([#4319](https://github.com/ExodusMovement/exodus-hydra/issues/4319)) ([883954a](https://github.com/ExodusMovement/exodus-hydra/commit/883954ad80acd1b01183a848963c6d0181e66bb7))

## [2.0.0-alpha.132](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.131...@exodus/headless@2.0.0-alpha.132) (2023-10-03)

### Features

- **crypto-news-monitor:** add redux module ([#4294](https://github.com/ExodusMovement/exodus-hydra/issues/4294)) ([fed61cb](https://github.com/ExodusMovement/exodus-hydra/commit/fed61cbd7ba9bdb37efea6288078a2aa76c22364))

## [2.0.0-alpha.131](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.130...@exodus/headless@2.0.0-alpha.131) (2023-09-27)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.130](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.129...@exodus/headless@2.0.0-alpha.130) (2023-09-22)

### Bug Fixes

- tests ([#4187](https://github.com/ExodusMovement/exodus-hydra/issues/4187)) ([8d25c40](https://github.com/ExodusMovement/exodus-hydra/commit/8d25c40905ab08ea4f837ce34eeff793072b5ee9))

## [2.0.0-alpha.129](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.128...@exodus/headless@2.0.0-alpha.129) (2023-09-20)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.128](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.127...@exodus/headless@2.0.0-alpha.128) (2023-09-19)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.127](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.126...@exodus/headless@2.0.0-alpha.127) (2023-09-19)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.126](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.125...@exodus/headless@2.0.0-alpha.126) (2023-09-19)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.125](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.124...@exodus/headless@2.0.0-alpha.125) (2023-09-18)

### ⚠ BREAKING CHANGES

- **headless:** ship assets feature (#4100)

### Features

- **headless:** emit pre-load event ([#4102](https://github.com/ExodusMovement/exodus-hydra/issues/4102)) ([0db6168](https://github.com/ExodusMovement/exodus-hydra/commit/0db616811faf4a3926fd8dc9fe8d39aab88fa728))
- **headless:** ship assets feature ([#4100](https://github.com/ExodusMovement/exodus-hydra/issues/4100)) ([694accc](https://github.com/ExodusMovement/exodus-hydra/commit/694accc504893e08d3d47f16a704e141953bdcca))

## [2.0.0-alpha.124](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.123...@exodus/headless@2.0.0-alpha.124) (2023-09-16)

- add storage namespace for wallet-compatibilty-modes [1cf62547](https://github.com/ExodusMovement/exodus-hydra/pull/3644/commits/1cf6254755f8b9326b55afae21b6a2cf92e998a9)

## [2.0.0-alpha.123](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.122...@exodus/headless@2.0.0-alpha.123) (2023-09-12)

### Bug Fixes

- dedupe baseAssetNamesToMonitor atom ([#3875](https://github.com/ExodusMovement/exodus-hydra/issues/3875)) ([add2cdb](https://github.com/ExodusMovement/exodus-hydra/commit/add2cdb6f68d2d615e4043ff606f66129622c303))

## [2.0.0-alpha.122](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.121...@exodus/headless@2.0.0-alpha.122) (2023-09-11)

### Features

- add asset preferences to assets-feature redux module ([#3879](https://github.com/ExodusMovement/exodus-hydra/issues/3879)) ([6b60a16](https://github.com/ExodusMovement/exodus-hydra/commit/6b60a162a2af845374911ccacf1c58dbf2620523))
- add assets module definition ([#3931](https://github.com/ExodusMovement/exodus-hydra/issues/3931)) ([3157f44](https://github.com/ExodusMovement/exodus-hydra/commit/3157f44de260fa4c2c48dda311f907c114b07088))
- add async flag to `onAboveThreshold` ([#3915](https://github.com/ExodusMovement/exodus-hydra/issues/3915)) ([70d304d](https://github.com/ExodusMovement/exodus-hydra/commit/70d304d27a84fbe17612c68773c29fc0affdb07c))
- **apy-rates:** remove atom suffix to event ([#3896](https://github.com/ExodusMovement/exodus-hydra/issues/3896)) ([3d83a22](https://github.com/ExodusMovement/exodus-hydra/commit/3d83a223b95859572d074bea834ca71de6340da0))
- **connected-origins:** remove atom suffix to event ([#3897](https://github.com/ExodusMovement/exodus-hydra/issues/3897)) ([1dae6dd](https://github.com/ExodusMovement/exodus-hydra/commit/1dae6ddc3cf681e718913ca1f9edc3bb97be5145))

## [2.0.0-alpha.121](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.120...@exodus/headless@2.0.0-alpha.121) (2023-09-07)

### Features

- **headless:** do not attach atoms anymore ([#3890](https://github.com/ExodusMovement/exodus-hydra/issues/3890)) ([78894d7](https://github.com/ExodusMovement/exodus-hydra/commit/78894d7f9148f6f2754cc71ecf649161d7056558))

### Bug Fixes

- headless dependency definition ([#3889](https://github.com/ExodusMovement/exodus-hydra/issues/3889)) ([627b24e](https://github.com/ExodusMovement/exodus-hydra/commit/627b24e3fa214e5222d1c118deb0eb7baae8f144))

## [2.0.0-alpha.120](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.119...@exodus/headless@2.0.0-alpha.120) (2023-09-06)

### Features

- support additional Solana derivation paths ([#3418](https://github.com/ExodusMovement/exodus-hydra/issues/3418)) ([abd701d](https://github.com/ExodusMovement/exodus-hydra/commit/abd701d44f928c1d3a0a99f23b1240ef3b9b2f24))

## [2.0.0-alpha.119](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.118...@exodus/headless@2.0.0-alpha.119) (2023-09-01)

### ⚠ BREAKING CHANGES

- **ui-config:** expose utils to compute events (#3819)

### Features

- **ui-config:** expose utils to compute events ([#3819](https://github.com/ExodusMovement/exodus-hydra/issues/3819)) ([32d8bfd](https://github.com/ExodusMovement/exodus-hydra/commit/32d8bfd0a992ee25c9771dfe875683a4b8c8ae3d))

## [2.0.0-alpha.118](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.117...@exodus/headless@2.0.0-alpha.118) (2023-09-01)

### Bug Fixes

- bump preprocessor to include performance monitor ([#3814](https://github.com/ExodusMovement/exodus-hydra/issues/3814)) ([68a50e8](https://github.com/ExodusMovement/exodus-hydra/commit/68a50e830acc5713c4629758b9104c2eae16cb71))

## [2.0.0-alpha.117](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.116...@exodus/headless@2.0.0-alpha.117) (2023-08-31)

### ⚠ BREAKING CHANGES

- accept feature config (#3789)
- use injected fetchival (#3748)

### Features

- accept feature config ([#3789](https://github.com/ExodusMovement/exodus-hydra/issues/3789)) ([beac45f](https://github.com/ExodusMovement/exodus-hydra/commit/beac45fd516383b1ab48fc077a417cbc06ba9f5b))
- use injected fetchival ([#3748](https://github.com/ExodusMovement/exodus-hydra/issues/3748)) ([46b226b](https://github.com/ExodusMovement/exodus-hydra/commit/46b226ba28fdc0a600d0bc803eb7c4083d49f2d7))

## [2.0.0-alpha.116](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.115...@exodus/headless@2.0.0-alpha.116) (2023-08-28)

### Code Refactoring

- refactor: load assets on start (#3725)

## [2.0.0-alpha.115](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.114...@exodus/headless@2.0.0-alpha.115) (2023-08-28)

### Features

- bump balances in headless ([#3666](https://github.com/ExodusMovement/exodus-hydra/issues/3666)) ([2c58bb0](https://github.com/ExodusMovement/exodus-hydra/commit/2c58bb02654f3bd52854cabf2f182a0bc6cb38f2))

## [2.0.0-alpha.114](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.113...@exodus/headless@2.0.0-alpha.114) (2023-08-28)

### ⚠ BREAKING CHANGES

- **headless:** remove attached restoringAssetsAtom (#3639)

  use atom observer of restore-progress-tracker@2.1.0 instead

### Features

- upgrade auto-enable-assets-plugin https://github.com/ExodusMovement/exodus-hydra/pull/3655

### Code Refactoring

- **headless:** remove attached restoringAssetsAtom ([#3639](https://github.com/ExodusMovement/exodus-hydra/issues/3639)) ([d541956](https://github.com/ExodusMovement/exodus-hydra/commit/d541956e9d28cbcc1689a39ed45caaffabf6ce4c))

## [2.0.0-alpha.113](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.112...@exodus/headless@2.0.0-alpha.113) (2023-08-25)

### ⚠ BREAKING CHANGES

- emit rates from plugin (#3572)

### Features

- emit rates from plugin ([#3572](https://github.com/ExodusMovement/exodus-hydra/issues/3572)) ([ae25681](https://github.com/ExodusMovement/exodus-hydra/commit/ae25681940138927581efe32740125571f9a71ae))

## [2.0.0-alpha.112](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.111...@exodus/headless@2.0.0-alpha.112) (2023-08-25)

### Features

- update config preprocessor ([#3621](https://github.com/ExodusMovement/exodus-hydra/issues/3621)) ([6b1ba7a](https://github.com/ExodusMovement/exodus-hydra/commit/6b1ba7a8a6b2436b8561d5a346de87229ae8826e))

## [2.0.0-alpha.111](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.110...@exodus/headless@2.0.0-alpha.111) (2023-08-23)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.110](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.109...@exodus/headless@2.0.0-alpha.110) (2023-08-23)

### Features

- add restartAutoLockTimer to wallet api ([#3552](https://github.com/ExodusMovement/exodus-hydra/issues/3552)) ([0de829d](https://github.com/ExodusMovement/exodus-hydra/commit/0de829d4ff321ed7cd340f9a6c16567a6f1bc74f))

## [2.0.0-alpha.109](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.108...@exodus/headless@2.0.0-alpha.109) (2023-08-22)

### Features

- update rates-monitor in headless ([#3510](https://github.com/ExodusMovement/exodus-hydra/issues/3510)) ([21fc5b9](https://github.com/ExodusMovement/exodus-hydra/commit/21fc5b9550152701d42573b9c9dec615db6a7d33))

## [2.0.0-alpha.108](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.107...@exodus/headless@2.0.0-alpha.108) (2023-08-21)

### ⚠ BREAKING CHANGES

- balances.load (#3383)

### Features

- balances.load ([#3383](https://github.com/ExodusMovement/exodus-hydra/issues/3383)) ([754179f](https://github.com/ExodusMovement/exodus-hydra/commit/754179f65713afc19490240702aa0fee18047073))

## [2.0.0-alpha.107](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.106...@exodus/headless@2.0.0-alpha.107) (2023-08-17)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.106](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.105...@exodus/headless@2.0.0-alpha.106) (2023-08-16)

### Features

- improve error from plugin ([#3398](https://github.com/ExodusMovement/exodus-hydra/issues/3398)) ([22371a3](https://github.com/ExodusMovement/exodus-hydra/commit/22371a3166ee55fe4c8ff68bd2b9d0b5918e3671))
- no reporting export when wallet is locked ([#3393](https://github.com/ExodusMovement/exodus-hydra/issues/3393)) ([da76b0b](https://github.com/ExodusMovement/exodus-hydra/commit/da76b0bc65df1b7ffc5b32a5148985c3b1a191f9))

### Bug Fixes

- **nfts:** monitors shouldn't return empty data if network requests fail ([#3159](https://github.com/ExodusMovement/exodus-hydra/issues/3159)) ([a512bbf](https://github.com/ExodusMovement/exodus-hydra/commit/a512bbf933d92d12d2a54342422868d88b3aabdf))

## [2.0.0-alpha.105](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.104...@exodus/headless@2.0.0-alpha.105) (2023-08-11)

### ⚠ BREAKING CHANGES

- change ui config data structure (#3294)

### Features

- change ui config data structure ([#3294](https://github.com/ExodusMovement/exodus-hydra/issues/3294)) ([eaceb99](https://github.com/ExodusMovement/exodus-hydra/commit/eaceb99ad4310255ff70769435f16f2daa43ce5a))

## [2.0.0-alpha.104](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.103...@exodus/headless@2.0.0-alpha.104) (2023-08-10)

### Bug Fixes

- don't require fusionKeysDeferred in migration logic ([#3298](https://github.com/ExodusMovement/exodus-hydra/issues/3298)) ([fef851d](https://github.com/ExodusMovement/exodus-hydra/commit/fef851dd4b806cb855a7fffedfce3651f8aecb61))

## [2.0.0-alpha.103](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.102...@exodus/headless@2.0.0-alpha.103) (2023-08-09)

### Features

- **headless:** attach migrations ([#3279](https://github.com/ExodusMovement/exodus-hydra/issues/3279)) ([4f78909](https://github.com/ExodusMovement/exodus-hydra/commit/4f78909223b6517855f12ea31ee5976cdf8a3513))

## [2.0.0-alpha.102](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.101...@exodus/headless@2.0.0-alpha.102) (2023-08-09)

### ⚠ BREAKING CHANGES

- deserialize address provider apis (#3265)

### Features

- deserialize address provider apis ([#3265](https://github.com/ExodusMovement/exodus-hydra/issues/3265)) ([db894e9](https://github.com/ExodusMovement/exodus-hydra/commit/db894e92c8f16ebd1278a56b353f1dc7a1c06b59))

## [2.0.0-alpha.101](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.100...@exodus/headless@2.0.0-alpha.101) (2023-08-09)

### Features

- bump enabled-assets ([#3250](https://github.com/ExodusMovement/exodus-hydra/issues/3250)) ([26b2ea8](https://github.com/ExodusMovement/exodus-hydra/commit/26b2ea896470506b7af310564c1d1516db521e56))

## [2.0.0-alpha.100](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.99...@exodus/headless@2.0.0-alpha.100) (2023-08-09)

### ⚠ BREAKING CHANGES

- add stop lifecycle hook (#3251)

### Features

- add stop lifecycle hook ([#3251](https://github.com/ExodusMovement/exodus-hydra/issues/3251)) ([e713074](https://github.com/ExodusMovement/exodus-hydra/commit/e7130744f557087aa5ae65bddc2f0bea63f6c1e3))

## [2.0.0-alpha.99](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.98...@exodus/headless@2.0.0-alpha.99) (2023-08-08)

### Bug Fixes

- remove unused @exodus/fusion dep from headless ([#3229](https://github.com/ExodusMovement/exodus-hydra/issues/3229)) ([e8b1ce6](https://github.com/ExodusMovement/exodus-hydra/commit/e8b1ce6835652e9943bbeba8969ee5b2170a6caf))

## [2.0.0-alpha.98](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.97...@exodus/headless@2.0.0-alpha.98) (2023-08-05)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.97](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.96...@exodus/headless@2.0.0-alpha.97) (2023-08-01)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.96](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.95...@exodus/headless@2.0.0-alpha.96) (2023-08-01)

### ⚠ BREAKING CHANGES

- **connected-origins:** update connected origins add api (#3031)

### Code Refactoring

- **connected-origins:** update connected origins add api ([#3031](https://github.com/ExodusMovement/exodus-hydra/issues/3031)) ([c5da33f](https://github.com/ExodusMovement/exodus-hydra/commit/c5da33f126e311ea28155182c7117f1fbde4a2a5))

## [2.0.0-alpha.95](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.94...@exodus/headless@2.0.0-alpha.95) (2023-08-01)

### ⚠ BREAKING CHANGES

- ship nfts with nfts proxy (#3062)

### Features

- **headless:** clear fusion ([#3033](https://github.com/ExodusMovement/exodus-hydra/issues/3033)) ([bf5cfd6](https://github.com/ExodusMovement/exodus-hydra/commit/bf5cfd672a639ef933fbcc52d4c394cbd28d8b5f))
- ship nfts with nfts proxy ([#3062](https://github.com/ExodusMovement/exodus-hydra/issues/3062)) ([f32734d](https://github.com/ExodusMovement/exodus-hydra/commit/f32734decfaafff624cd0ee784473855b343bd9e))

## [2.0.0-alpha.94](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.93...@exodus/headless@2.0.0-alpha.94) (2023-07-27)

### Features

- integrate safe report into headless ([#2952](https://github.com/ExodusMovement/exodus-hydra/issues/2952)) ([49c8cf9](https://github.com/ExodusMovement/exodus-hydra/commit/49c8cf93022204c3e2dfadf95b5af2ca7151976e))

## [2.0.0-alpha.93](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.89...@exodus/headless@2.0.0-alpha.93) (2023-07-26)

### ⚠ BREAKING CHANGES

- fee-monitors feature (#2930)

### Features

- fee-monitors feature ([#2930](https://github.com/ExodusMovement/exodus-hydra/issues/2930)) ([9c0a6a0](https://github.com/ExodusMovement/exodus-hydra/commit/9c0a6a0967599fd4007c6987d0ebc539a4bbcb40))
- pricing feature ([#2933](https://github.com/ExodusMovement/exodus-hydra/issues/2933)) ([4b668a9](https://github.com/ExodusMovement/exodus-hydra/commit/4b668a9ee8f48abf4323379c0923a54a1d1f6c9b))
- upgrade blockchain-metadata in headless ([#2949](https://github.com/ExodusMovement/exodus-hydra/issues/2949)) ([1204d7f](https://github.com/ExodusMovement/exodus-hydra/commit/1204d7fcd8710ad611e3085f8ed0c95b5d28546b))

## [2.0.0-alpha.92](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.89...@exodus/headless@2.0.0-alpha.92) (2023-07-26)

### ⚠ BREAKING CHANGES

- fee-monitors feature (#2930)

### Features

- fee-monitors feature ([#2930](https://github.com/ExodusMovement/exodus-hydra/issues/2930)) ([9c0a6a0](https://github.com/ExodusMovement/exodus-hydra/commit/9c0a6a0967599fd4007c6987d0ebc539a4bbcb40))
- pricing feature ([#2933](https://github.com/ExodusMovement/exodus-hydra/issues/2933)) ([4b668a9](https://github.com/ExodusMovement/exodus-hydra/commit/4b668a9ee8f48abf4323379c0923a54a1d1f6c9b))

## [2.0.0-alpha.91](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.89...@exodus/headless@2.0.0-alpha.91) (2023-07-26)

### ⚠ BREAKING CHANGES

- fee-monitors feature (#2930)

### Features

- fee-monitors feature ([#2930](https://github.com/ExodusMovement/exodus-hydra/issues/2930)) ([9c0a6a0](https://github.com/ExodusMovement/exodus-hydra/commit/9c0a6a0967599fd4007c6987d0ebc539a4bbcb40))

## [2.0.0-alpha.90](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.89...@exodus/headless@2.0.0-alpha.90) (2023-07-26)

### BREAKING CHANGES

- update @exodus/blockchain-metadata@10.0.0 https://github.com/ExodusMovement/exodus-hydra/commit/35756cb503622e86d97a238938df8c5433eb96a1

## [2.0.0-alpha.89](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.87...@exodus/headless@2.0.0-alpha.89) (2023-07-25)

### ⚠ BREAKING CHANGES

- remote-config feature (#2899)

### Features

- remote-config feature ([#2899](https://github.com/ExodusMovement/exodus-hydra/issues/2899)) ([fcbe873](https://github.com/ExodusMovement/exodus-hydra/commit/fcbe87358e6258205ce969336ec4ab19e62f3270))
- remote-config module ([#2888](https://github.com/ExodusMovement/exodus-hydra/issues/2888)) ([8056a8b](https://github.com/ExodusMovement/exodus-hydra/commit/8056a8bc4f6ac05b107077a6668f2bc3f2a3824f))

## [2.0.0-alpha.88](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.87...@exodus/headless@2.0.0-alpha.88) (2023-07-25)

### Features

- remote-config module ([#2888](https://github.com/ExodusMovement/exodus-hydra/issues/2888)) ([8056a8b](https://github.com/ExodusMovement/exodus-hydra/commit/8056a8bc4f6ac05b107077a6668f2bc3f2a3824f))

## [2.0.0-alpha.87](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.86...@exodus/headless@2.0.0-alpha.87) (2023-07-25)

### Features

- **headless:** use locale feature ([#2880](https://github.com/ExodusMovement/exodus-hydra/issues/2880)) ([7371aa4](https://github.com/ExodusMovement/exodus-hydra/commit/7371aa41e90f4150a448fc6ce8501033e6def193))

## [2.0.0-alpha.86](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.85...@exodus/headless@2.0.0-alpha.86) (2023-07-25)

### Bug Fixes

- restoreAtom ([#2878](https://github.com/ExodusMovement/exodus-hydra/issues/2878)) ([8725a49](https://github.com/ExodusMovement/exodus-hydra/commit/8725a49ad51c0658b15c6604b333b6479bef64d9))

## [2.0.0-alpha.85](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.84...@exodus/headless@2.0.0-alpha.85) (2023-07-24)

### ⚠ BREAKING CHANGES

- enabled assets feature (#2867)

### Features

- enabled assets feature ([#2867](https://github.com/ExodusMovement/exodus-hydra/issues/2867)) ([befedcd](https://github.com/ExodusMovement/exodus-hydra/commit/befedcdaf497013bf8806bae60ba89f370c742c1))

## [2.0.0-alpha.84](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.83...@exodus/headless@2.0.0-alpha.84) (2023-07-24)

### ⚠ BREAKING CHANGES

- available-assets feature (#2831)

### Features

- available-assets feature ([#2831](https://github.com/ExodusMovement/exodus-hydra/issues/2831)) ([ec082db](https://github.com/ExodusMovement/exodus-hydra/commit/ec082db68823ebc75bb1332ac2bc1c26f50dbccd))

## [2.0.0-alpha.83](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.81...@exodus/headless@2.0.0-alpha.83) (2023-07-21)

### ⚠ BREAKING CHANGES

- rates-monitor feature (#2829)
- ship headless without market history (#2827)

### Features

- rates-monitor feature ([#2829](https://github.com/ExodusMovement/exodus-hydra/issues/2829)) ([52c3bbf](https://github.com/ExodusMovement/exodus-hydra/commit/52c3bbf4eb01a7ca750735786b6a9699748798dc))
- ship headless without market history ([#2827](https://github.com/ExodusMovement/exodus-hydra/issues/2827)) ([af70fdc](https://github.com/ExodusMovement/exodus-hydra/commit/af70fdc776612d41467bda953227501dd748b4a9))

## [2.0.0-alpha.82](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.80...@exodus/headless@2.0.0-alpha.82) (2023-07-21)

### ⚠ BREAKING CHANGES

- ship headless without market history (#2827)

### Features

- attach atoms to load event ([#2814](https://github.com/ExodusMovement/exodus-hydra/issues/2814)) ([cd4605e](https://github.com/ExodusMovement/exodus-hydra/commit/cd4605ed17f48c34f59624c656933226e29f085a))
- ship headless without market history ([#2827](https://github.com/ExodusMovement/exodus-hydra/issues/2827)) ([af70fdc](https://github.com/ExodusMovement/exodus-hydra/commit/af70fdc776612d41467bda953227501dd748b4a9))

## [2.0.0-alpha.80](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.79...@exodus/headless@2.0.0-alpha.80) (2023-07-21)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.79](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.78...@exodus/headless@2.0.0-alpha.79) (2023-07-21)

### Bug Fixes

- run migrations on autoUnlock ([#2812](https://github.com/ExodusMovement/exodus-hydra/issues/2812)) ([974d7f8](https://github.com/ExodusMovement/exodus-hydra/commit/974d7f805a7f92b607327bdc8f6c27cefdfa1be1))

## [2.0.0-alpha.78](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.76...@exodus/headless@2.0.0-alpha.78) (2023-07-21)

### ⚠ BREAKING CHANGES

- feature-flags feature (#2797)
- balances module (#2756)

### Features

- balances module ([#2756](https://github.com/ExodusMovement/exodus-hydra/issues/2756)) ([de1f9d6](https://github.com/ExodusMovement/exodus-hydra/commit/de1f9d612265d598f0e4a1497577900d9f3e16b2))
- feature-flags feature ([#2797](https://github.com/ExodusMovement/exodus-hydra/issues/2797)) ([5137498](https://github.com/ExodusMovement/exodus-hydra/commit/51374984a45fbcc22d22d8c1da760b5afb613602))

## [2.0.0-alpha.77](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.76...@exodus/headless@2.0.0-alpha.77) (2023-07-21)

### ⚠ BREAKING CHANGES

- balances module (#2756)

### Features

- balances module ([#2756](https://github.com/ExodusMovement/exodus-hydra/issues/2756)) ([de1f9d6](https://github.com/ExodusMovement/exodus-hydra/commit/de1f9d612265d598f0e4a1497577900d9f3e16b2))

## [2.0.0-alpha.76](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.75...@exodus/headless@2.0.0-alpha.76) (2023-07-20)

### Features

- nfts assets extensions ([#2702](https://github.com/ExodusMovement/exodus-hydra/issues/2702)) ([e3b5f30](https://github.com/ExodusMovement/exodus-hydra/commit/e3b5f30920f156aa92cc78e272b10f28e9cbc70c))
- **wallet:** backed up atom ([#2745](https://github.com/ExodusMovement/exodus-hydra/issues/2745)) ([9750ee2](https://github.com/ExodusMovement/exodus-hydra/commit/9750ee2aadcdd25b0175425a61d2fbad22cddeb2))

## [2.0.0-alpha.75](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.74...@exodus/headless@2.0.0-alpha.75) (2023-07-18)

### Bug Fixes

- restore progress tracker ([#2662](https://github.com/ExodusMovement/exodus-hydra/issues/2662)) ([cbe506e](https://github.com/ExodusMovement/exodus-hydra/commit/cbe506eab083ba1f7cf3d4c85f28dc108db202df))

## [2.0.0-alpha.74](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.73...@exodus/headless@2.0.0-alpha.74) (2023-07-17)

### Features

- bump wallet deps in headless ([#2675](https://github.com/ExodusMovement/exodus-hydra/issues/2675)) ([3b8eb61](https://github.com/ExodusMovement/exodus-hydra/commit/3b8eb61ba73b7d1ee50eb8cc54ac60f7763645f1))
- move fees asset load to start event ([#2611](https://github.com/ExodusMovement/exodus-hydra/issues/2611)) ([2575ba6](https://github.com/ExodusMovement/exodus-hydra/commit/2575ba6a07c58f86cf344ab0f807377c13002d70))

## [2.0.0-alpha.73](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.72...@exodus/headless@2.0.0-alpha.73) (2023-07-17)

### Bug Fixes

- restore-plugin and restore-progress-tracker ([#2642](https://github.com/ExodusMovement/exodus-hydra/issues/2642)) ([d7f704f](https://github.com/ExodusMovement/exodus-hydra/commit/d7f704f877651ffa9eb087476c5ba8322caf2f0e))

## [2.0.0-alpha.72](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.71...@exodus/headless@2.0.0-alpha.72) (2023-07-14)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.71](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.70...@exodus/headless@2.0.0-alpha.71) (2023-07-14)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.70](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.68...@exodus/headless@2.0.0-alpha.70) (2023-07-14)

### ⚠ BREAKING CHANGES

- nfts feature out of headless (#2588)

### Features

- geolocation feature ([#2600](https://github.com/ExodusMovement/exodus-hydra/issues/2600)) ([457df6f](https://github.com/ExodusMovement/exodus-hydra/commit/457df6f8e8ef1f515914b901202b5b81cca59b4b))
- nfts feature out of headless ([#2588](https://github.com/ExodusMovement/exodus-hydra/issues/2588)) ([86ac6f5](https://github.com/ExodusMovement/exodus-hydra/commit/86ac6f516d7d39fbe5174c3d31ab82f5561b17aa))

## [2.0.0-alpha.69](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.68...@exodus/headless@2.0.0-alpha.69) (2023-07-14)

### Features

- geolocation feature ([#2600](https://github.com/ExodusMovement/exodus-hydra/issues/2600)) ([457df6f](https://github.com/ExodusMovement/exodus-hydra/commit/457df6f8e8ef1f515914b901202b5b81cca59b4b))

## [2.0.0-alpha.68](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.67...@exodus/headless@2.0.0-alpha.68) (2023-07-13)

### ⚠ BREAKING CHANGES

- blockchainMetadata atoms (#2118)

### Features

- blockchainMetadata atoms ([#2118](https://github.com/ExodusMovement/exodus-hydra/issues/2118)) ([e555286](https://github.com/ExodusMovement/exodus-hydra/commit/e555286189dd34ee12b3d133063f4bc24579595c))

## [2.0.0-alpha.67](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.66...@exodus/headless@2.0.0-alpha.67) (2023-07-13)

### Features

- use restore-progress-plugin ([#2499](https://github.com/ExodusMovement/exodus-hydra/issues/2499)) ([618f6ea](https://github.com/ExodusMovement/exodus-hydra/commit/618f6ea139e8e1c702a1a7d6af020b89c68e7d1d))

## [2.0.0-alpha.66](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.65...@exodus/headless@2.0.0-alpha.66) (2023-07-11)

### Features

- export `fiatBalances` factory ([#2314](https://github.com/ExodusMovement/exodus-hydra/issues/2314)) ([da0dd61](https://github.com/ExodusMovement/exodus-hydra/commit/da0dd616d09188924d348f11437853bbfb438b54))

### Bug Fixes

- add missing types ([#2423](https://github.com/ExodusMovement/exodus-hydra/issues/2423)) ([b9cbf21](https://github.com/ExodusMovement/exodus-hydra/commit/b9cbf21005ff9ff12e9a5b72ff833c37d67e848e))
- re-emit start after hooks ran ([#2508](https://github.com/ExodusMovement/exodus-hydra/issues/2508)) ([bcb039f](https://github.com/ExodusMovement/exodus-hydra/commit/bcb039fd9339611d9900b7f67c4ba643e6203dd0))

## [2.0.0-alpha.65](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.64...@exodus/headless@2.0.0-alpha.65) (2023-07-07)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.64](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.63...@exodus/headless@2.0.0-alpha.64) (2023-07-06)

### ⚠ BREAKING CHANGES

- market-history feature (#2361)
- move atoms from headless to market-history (#2360)
- **headless:** extract connected origins (#2352)
- move in-memory address cache to address cache module (#2336)

### Features

- don't use in-memory cache in tests ([#2344](https://github.com/ExodusMovement/exodus-hydra/issues/2344)) ([48bf0e4](https://github.com/ExodusMovement/exodus-hydra/commit/48bf0e4edfc0fc36ae9a1ec76360f619c6e2f864))
- **headless:** extract connected origins ([#2352](https://github.com/ExodusMovement/exodus-hydra/issues/2352)) ([41b8172](https://github.com/ExodusMovement/exodus-hydra/commit/41b8172f326d1f414523851fa2e3f3fb074aafba))
- market-history feature ([#2361](https://github.com/ExodusMovement/exodus-hydra/issues/2361)) ([9132471](https://github.com/ExodusMovement/exodus-hydra/commit/9132471cafdf95f46760b6d4528e91210493cab1))

### Code Refactoring

- move in-memory address cache to address cache module ([#2336](https://github.com/ExodusMovement/exodus-hydra/issues/2336)) ([d28a6c9](https://github.com/ExodusMovement/exodus-hydra/commit/d28a6c9843356d86262fb308cf40ecad023dc196))

### Miscellaneous Chores

- move atoms from headless to market-history ([#2360](https://github.com/ExodusMovement/exodus-hydra/issues/2360)) ([d452d74](https://github.com/ExodusMovement/exodus-hydra/commit/d452d74a8874ab5cb3221212405e2c45bb8d046f))

## [2.0.0-alpha.63](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.62...@exodus/headless@2.0.0-alpha.63) (2023-07-06)

### ⚠ BREAKING CHANGES

- **headless:** do not ship top-movers (#2333)
- **headless:** do not ship apy-rates (#2329)
- **headless:** do not ship kyc (#2327)

### Features

- export `wallet` feature ([#2345](https://github.com/ExodusMovement/exodus-hydra/issues/2345)) ([3c5f636](https://github.com/ExodusMovement/exodus-hydra/commit/3c5f6363b7d158ab4b47c28475907e33587f7587))
- **headless:** do not ship ab-testing ([#2330](https://github.com/ExodusMovement/exodus-hydra/issues/2330)) ([70be5ce](https://github.com/ExodusMovement/exodus-hydra/commit/70be5ce74c5ac1e197f2f03dcb6914248f1017d6))
- **headless:** do not ship apy-rates ([#2329](https://github.com/ExodusMovement/exodus-hydra/issues/2329)) ([94a4419](https://github.com/ExodusMovement/exodus-hydra/commit/94a441968d45d593c1853a2664415a28d515b4f9))
- **headless:** do not ship crypto-news ([#2332](https://github.com/ExodusMovement/exodus-hydra/issues/2332)) ([54f5775](https://github.com/ExodusMovement/exodus-hydra/commit/54f5775b1195bab98e6dca1bb85779d613de58bc))
- **headless:** do not ship kyc ([#2327](https://github.com/ExodusMovement/exodus-hydra/issues/2327)) ([38bf19e](https://github.com/ExodusMovement/exodus-hydra/commit/38bf19edac7337b757a3444b3275f46a85394931))
- **headless:** do not ship top-movers ([#2333](https://github.com/ExodusMovement/exodus-hydra/issues/2333)) ([10adeab](https://github.com/ExodusMovement/exodus-hydra/commit/10adeab9fa3059cdc6ac68a2c803a10c6225fa5c))

## [2.0.0-alpha.62](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.61...@exodus/headless@2.0.0-alpha.62) (2023-07-05)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.61](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.60...@exodus/headless@2.0.0-alpha.61) (2023-07-05)

### ⚠ BREAKING CHANGES

- market-history atom (#2160)

### Features

- market-history atom ([#2160](https://github.com/ExodusMovement/exodus-hydra/issues/2160)) ([b74364a](https://github.com/ExodusMovement/exodus-hydra/commit/b74364a47e8a51b3eea6b8cc870c731def65726b))

## [2.0.0-alpha.60](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.59...@exodus/headless@2.0.0-alpha.60) (2023-07-04)

### ⚠ BREAKING CHANGES

- export feature definition from connected origins (#2164)

### Features

- **address-provider:** move mock config atom and setter ([#2235](https://github.com/ExodusMovement/exodus-hydra/issues/2235)) ([b051025](https://github.com/ExodusMovement/exodus-hydra/commit/b0510256d557246589f939b64bec7e38b17ef779))
- export feature definition from connected origins ([#2164](https://github.com/ExodusMovement/exodus-hydra/issues/2164)) ([b1fd09d](https://github.com/ExodusMovement/exodus-hydra/commit/b1fd09d7d05d2088f4e12da80a983850d91659f5))

## [2.0.0-alpha.59](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.58...@exodus/headless@2.0.0-alpha.59) (2023-07-04)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.58](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.57...@exodus/headless@2.0.0-alpha.58) (2023-07-03)

### Features

- add `currencies` to txs ([#2180](https://github.com/ExodusMovement/exodus-hydra/issues/2180)) ([d0439c1](https://github.com/ExodusMovement/exodus-hydra/commit/d0439c179b2b96993ff7ea8adc7b3143fdc2101d))
- memoizedKeychain module ([#2106](https://github.com/ExodusMovement/exodus-hydra/issues/2106)) ([ba92e86](https://github.com/ExodusMovement/exodus-hydra/commit/ba92e86b97eeef613d642837dc52702debd7e723))

## [2.0.0-alpha.57](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.56...@exodus/headless@2.0.0-alpha.57) (2023-07-03)

### Features

- log errors in application lifecycle hooks ([#2221](https://github.com/ExodusMovement/exodus-hydra/issues/2221)) ([6680b5a](https://github.com/ExodusMovement/exodus-hydra/commit/6680b5a5023376de29a02ac9864c207cc938f3b2))

## [2.0.0-alpha.56](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.55...@exodus/headless@2.0.0-alpha.56) (2023-06-30)

### ⚠ BREAKING CHANGES

- export feature definition from ab-testing (#2161)
- export feature definition from top-movers (#2165)
- export feature definition from kyc (#2167)
- export feature definition from crypto-news (#2163)
- export feature definition from apy-rates (#2162)
- export feature definition from address-provider (#2155)

### Features

- export feature definition from ab-testing ([#2161](https://github.com/ExodusMovement/exodus-hydra/issues/2161)) ([e773c68](https://github.com/ExodusMovement/exodus-hydra/commit/e773c68ec6581cad508d8b7bd3d096edaa7878ef))
- export feature definition from address-provider ([#2155](https://github.com/ExodusMovement/exodus-hydra/issues/2155)) ([a4f8da3](https://github.com/ExodusMovement/exodus-hydra/commit/a4f8da39400bac23f3d84afdb56315b5a8a37567))
- export feature definition from apy-rates ([#2162](https://github.com/ExodusMovement/exodus-hydra/issues/2162)) ([693a953](https://github.com/ExodusMovement/exodus-hydra/commit/693a953cad357b60aabeb66edc95a60bacbaf6b5))
- export feature definition from crypto-news ([#2163](https://github.com/ExodusMovement/exodus-hydra/issues/2163)) ([fd46794](https://github.com/ExodusMovement/exodus-hydra/commit/fd46794de45fed3ed574fb47efe6f8256dceea4f))
- export feature definition from kyc ([#2167](https://github.com/ExodusMovement/exodus-hydra/issues/2167)) ([b655a26](https://github.com/ExodusMovement/exodus-hydra/commit/b655a26539decfd3fe4f219505eaace2c26a2e97))
- export feature definition from top-movers ([#2165](https://github.com/ExodusMovement/exodus-hydra/issues/2165)) ([b9183fa](https://github.com/ExodusMovement/exodus-hydra/commit/b9183fae78b521f0275d2fcab42ea6f1790aca94))

### Bug Fixes

- delete backups when restart due to forgot passphrase ([#2144](https://github.com/ExodusMovement/exodus-hydra/issues/2144)) ([ba48906](https://github.com/ExodusMovement/exodus-hydra/commit/ba4890613b08f77986c74a4870fe29870f481233))

## [2.0.0-alpha.55](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.54...@exodus/headless@2.0.0-alpha.55) (2023-06-28)

### Bug Fixes

- make restart a lifecycle hook ([#2136](https://github.com/ExodusMovement/exodus-hydra/issues/2136)) ([dbb4269](https://github.com/ExodusMovement/exodus-hydra/commit/dbb42697fc09fb4a18a1918fa83c379171e2e7e3))

## [2.0.0-alpha.54](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.53...@exodus/headless@2.0.0-alpha.54) (2023-06-23)

### ⚠ BREAKING CHANGES

- make personal-notes opt-in (#2102)

### Features

- make personal-notes opt-in ([#2102](https://github.com/ExodusMovement/exodus-hydra/issues/2102)) ([324b64e](https://github.com/ExodusMovement/exodus-hydra/commit/324b64e616025ac7bd095028599736c0bfa97f74))

## [2.0.0-alpha.53](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.52...@exodus/headless@2.0.0-alpha.53) (2023-06-23)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.52](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.51...@exodus/headless@2.0.0-alpha.52) (2023-06-23)

### Bug Fixes

- avoid wrapping with `enforceObservableRules` again ([#2088](https://github.com/ExodusMovement/exodus-hydra/issues/2088)) ([7004c19](https://github.com/ExodusMovement/exodus-hydra/commit/7004c193968c445ea0e854f521fb6f4fc7f791e0))

## [2.0.0-alpha.51](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.50...@exodus/headless@2.0.0-alpha.51) (2023-06-21)

### Features

- **headless:** use(balances) ([#2049](https://github.com/ExodusMovement/exodus-hydra/issues/2049)) ([a5d5b79](https://github.com/ExodusMovement/exodus-hydra/commit/a5d5b79755f1bbdd346af0bb5bc009a96b7ba85a))

## [2.0.0-alpha.50](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.49...@exodus/headless@2.0.0-alpha.50) (2023-06-21)

### Features

- **headless:** export features api ([#2051](https://github.com/ExodusMovement/exodus-hydra/issues/2051)) ([71bfc37](https://github.com/ExodusMovement/exodus-hydra/commit/71bfc37d70484d90c99170ab9da406c8be02389b))
- **headless:** use(enabledAssets) ([#2047](https://github.com/ExodusMovement/exodus-hydra/issues/2047)) ([c2c7572](https://github.com/ExodusMovement/exodus-hydra/commit/c2c7572d290e908b2c84a5558e59f02f4182e3ae))
- **headless:** use(pricing) ([#2050](https://github.com/ExodusMovement/exodus-hydra/issues/2050)) ([1db7c9d](https://github.com/ExodusMovement/exodus-hydra/commit/1db7c9df72300f49a09e848c69747202f03c39ae))

### Performance Improvements

- prevent writing same value to atoms ([#2078](https://github.com/ExodusMovement/exodus-hydra/issues/2078)) ([bd901b4](https://github.com/ExodusMovement/exodus-hydra/commit/bd901b40a10c8983f2fe6fbb10c9dc8a81ccbd60))

## [2.0.0-alpha.49](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.48...@exodus/headless@2.0.0-alpha.49) (2023-06-21)

### ⚠ BREAKING CHANGES

- rename fusionAtomFactory => createFusionAtom (#2042)

### Features

- rename fusionAtomFactory => createFusionAtom ([#2042](https://github.com/ExodusMovement/exodus-hydra/issues/2042)) ([9db4d3f](https://github.com/ExodusMovement/exodus-hydra/commit/9db4d3f1367a16aeaa36e60a49352d36d3189cca))

## [2.0.0-alpha.48](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.47...@exodus/headless@2.0.0-alpha.48) (2023-06-20)

### Bug Fixes

- declare atoms in writesAtoms ([#2006](https://github.com/ExodusMovement/exodus-hydra/issues/2006)) ([02b7227](https://github.com/ExodusMovement/exodus-hydra/commit/02b72271116b4e3b034b7f889b0dc333fda17413))

## [2.0.0-alpha.47](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.46...@exodus/headless@2.0.0-alpha.47) (2023-06-18)

### Features

- use(wallet) ([#1994](https://github.com/ExodusMovement/exodus-hydra/issues/1994)) ([6686257](https://github.com/ExodusMovement/exodus-hydra/commit/668625744087ee77068fc64671ce80ea0c3c62a4))

## [2.0.0-alpha.46](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.45...@exodus/headless@2.0.0-alpha.46) (2023-06-18)

### Features

- use(featureFlags, apyRates, fees, addressProvider) ([#1993](https://github.com/ExodusMovement/exodus-hydra/issues/1993)) ([5aba49b](https://github.com/ExodusMovement/exodus-hydra/commit/5aba49bbea24f229900966c0abde5eb8932ac861))

## [2.0.0-alpha.45](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.44...@exodus/headless@2.0.0-alpha.45) (2023-06-18)

### Features

- use(geolocation, marketHistory, topMovers, rates) ([#1992](https://github.com/ExodusMovement/exodus-hydra/issues/1992)) ([2e8d634](https://github.com/ExodusMovement/exodus-hydra/commit/2e8d63426421ffcbec84a9b6fbc83eb913b47eba))

## [2.0.0-alpha.44](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.43...@exodus/headless@2.0.0-alpha.44) (2023-06-18)

### Features

- use(personalNotes, blockchainMetadata, remoteConfig, cryptoNews) ([#1991](https://github.com/ExodusMovement/exodus-hydra/issues/1991)) ([ccaaa4a](https://github.com/ExodusMovement/exodus-hydra/commit/ccaaa4ac44f8bed9de99418c394c40478eaeae69))
- validate type field on ioc.use() ([#1974](https://github.com/ExodusMovement/exodus-hydra/issues/1974)) ([b234c82](https://github.com/ExodusMovement/exodus-hydra/commit/b234c82a6f0550d34273590250b307a965b11295))

## [2.0.0-alpha.43](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.42...@exodus/headless@2.0.0-alpha.43) (2023-06-16)

### Features

- **headless:** integrate ab-testing module ([#1972](https://github.com/ExodusMovement/exodus-hydra/issues/1972)) ([6c063b4](https://github.com/ExodusMovement/exodus-hydra/commit/6c063b4d4f04d08c36f843577822e7d53f002d4f))

## [2.0.0-alpha.42](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.41...@exodus/headless@2.0.0-alpha.42) (2023-06-15)

### Features

- .use poc using with kyc and referrals ([#1778](https://github.com/ExodusMovement/exodus-hydra/issues/1778)) ([7f66163](https://github.com/ExodusMovement/exodus-hydra/commit/7f66163364517fe555de220ad3cafd86c7c68516))
- **headless:** use(nfts) ([#1963](https://github.com/ExodusMovement/exodus-hydra/issues/1963)) ([47ed141](https://github.com/ExodusMovement/exodus-hydra/commit/47ed141b93291938d8790a8697b55c9c9af230bd))
- use() more modules ([#1953](https://github.com/ExodusMovement/exodus-hydra/issues/1953)) ([4f0d987](https://github.com/ExodusMovement/exodus-hydra/commit/4f0d987e2b3c01829e11b430988168754ebce8f6))

### Bug Fixes

- new use modules api export ([#1958](https://github.com/ExodusMovement/exodus-hydra/issues/1958)) ([c7e87eb](https://github.com/ExodusMovement/exodus-hydra/commit/c7e87eb01f5fb79fcc3454a11485dadf638f88ef))
- remove duplicated kyc api ([#1955](https://github.com/ExodusMovement/exodus-hydra/issues/1955)) ([3357590](https://github.com/ExodusMovement/exodus-hydra/commit/33575908517230b5a187f0ac3b6e32e75982abdb))
- require plugin methods to be declared correctly ([#1945](https://github.com/ExodusMovement/exodus-hydra/issues/1945)) ([e7feae6](https://github.com/ExodusMovement/exodus-hydra/commit/e7feae6cfaa3cd0e9f9d074f4b5306a264d16b74))

## [2.0.0-alpha.41](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.40...@exodus/headless@2.0.0-alpha.41) (2023-06-15)

### Features

- log atom id in dev mode enhancers ([#1947](https://github.com/ExodusMovement/exodus-hydra/issues/1947)) ([1057ee9](https://github.com/ExodusMovement/exodus-hydra/commit/1057ee91cac678e60df3640641b0c3030f6dbaf7))

## [2.0.0-alpha.40](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.39...@exodus/headless@2.0.0-alpha.40) (2023-06-14)

### Bug Fixes

- bump feature-flags dep in headless ([#1942](https://github.com/ExodusMovement/exodus-hydra/issues/1942)) ([4598c23](https://github.com/ExodusMovement/exodus-hydra/commit/4598c23399b2ee44f9fb7259a58a751a8c03c428))

## [2.0.0-alpha.39](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.38...@exodus/headless@2.0.0-alpha.39) (2023-06-14)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.38](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.37...@exodus/headless@2.0.0-alpha.38) (2023-06-14)

### ⚠ BREAKING CHANGES

- move start out of resolve (#1916)

### Features

- clear personal notes as other modules ([#1922](https://github.com/ExodusMovement/exodus-hydra/issues/1922)) ([9324208](https://github.com/ExodusMovement/exodus-hydra/commit/9324208251f695a016f088bd0138a7ea5c838afa))
- move start out of resolve ([#1916](https://github.com/ExodusMovement/exodus-hydra/issues/1916)) ([85d53fd](https://github.com/ExodusMovement/exodus-hydra/commit/85d53fd547e6eebda8d8a992dffe5a21468baeab))

## [2.0.0-alpha.37](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.36...@exodus/headless@2.0.0-alpha.37) (2023-06-09)

### Features

- **headless:** stop clearing atoms on attach ([#1854](https://github.com/ExodusMovement/exodus-hydra/issues/1854)) ([16a7f23](https://github.com/ExodusMovement/exodus-hydra/commit/16a7f23fccbc2355810fa1ca837886922056c6f0))

## [2.0.0-alpha.36](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.35...@exodus/headless@2.0.0-alpha.36) (2023-06-09)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.35](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.34...@exodus/headless@2.0.0-alpha.35) (2023-06-08)

### Bug Fixes

- add handler to clear connected-origins ([#1860](https://github.com/ExodusMovement/exodus-hydra/issues/1860)) ([0f294b4](https://github.com/ExodusMovement/exodus-hydra/commit/0f294b492f43ace082b5fb72bb5d0b9fa8d14351))
- passphraseCache is not an adapter ([#1744](https://github.com/ExodusMovement/exodus-hydra/issues/1744)) ([e382e7a](https://github.com/ExodusMovement/exodus-hydra/commit/e382e7a9ec95b4fb35231edb723cb25ceac07cc1))

## [2.0.0-alpha.34](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.33...@exodus/headless@2.0.0-alpha.34) (2023-06-07)

### Features

- migrate nfts module and monitor to headless ([#1812](https://github.com/ExodusMovement/exodus-hydra/issues/1812)) ([55e3ac2](https://github.com/ExodusMovement/exodus-hydra/commit/55e3ac2755ba69339c331cb440e89458b039f128))

## [2.0.0-alpha.33](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.32...@exodus/headless@2.0.0-alpha.33) (2023-06-07)

### Features

- add apy rates monitor to headless ([#1830](https://github.com/ExodusMovement/exodus-hydra/issues/1830)) ([6040f4e](https://github.com/ExodusMovement/exodus-hydra/commit/6040f4eacc4b0ea29a25a28c21f6d4c07c833dd4))

## [2.0.0-alpha.32](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.31...@exodus/headless@2.0.0-alpha.32) (2023-06-06)

### Features

- add auto enable assets to headless ([#1803](https://github.com/ExodusMovement/exodus-hydra/issues/1803)) ([11996d9](https://github.com/ExodusMovement/exodus-hydra/commit/11996d9a9b23a5d2d1ec1aa30b5e41d05e66ed6a))

## [2.0.0-alpha.31](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.30...@exodus/headless@2.0.0-alpha.31) (2023-06-05)

### ⚠ BREAKING CHANGES

- reuse dependency preprocessor with clients (#1779)

### Features

- reuse dependency preprocessor with clients ([#1779](https://github.com/ExodusMovement/exodus-hydra/issues/1779)) ([ac7a402](https://github.com/ExodusMovement/exodus-hydra/commit/ac7a40233a572d299ee033fd64225a3d9d6a8b98))

## [2.0.0-alpha.30](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.29...@exodus/headless@2.0.0-alpha.30) (2023-06-01)

### Features

- port base asset names to monitor atom changes to headless ([#1756](https://github.com/ExodusMovement/exodus-hydra/issues/1756)) ([edebc00](https://github.com/ExodusMovement/exodus-hydra/commit/edebc00f7264b7450cc18919b472c33b1f180797))

## [2.0.0-alpha.29](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.28...@exodus/headless@2.0.0-alpha.29) (2023-06-01)

### Features

- allow replacing existing dependencies ([#1753](https://github.com/ExodusMovement/exodus-hydra/issues/1753)) ([df6060d](https://github.com/ExodusMovement/exodus-hydra/commit/df6060d09f67dac21f3994dee04223567c921d0a))

## [2.0.0-alpha.28](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.27...@exodus/headless@2.0.0-alpha.28) (2023-05-31)

### Features

- add crypto news monitor to headless ([#1750](https://github.com/ExodusMovement/exodus-hydra/issues/1750)) ([64d46a3](https://github.com/ExodusMovement/exodus-hydra/commit/64d46a3d95c3b34d504b0b7128961df1427b6853))

## [2.0.0-alpha.27](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.26...@exodus/headless@2.0.0-alpha.27) (2023-05-31)

### Features

- integrate top-movers monitor into headless ([#1743](https://github.com/ExodusMovement/exodus-hydra/issues/1743)) ([05c4b22](https://github.com/ExodusMovement/exodus-hydra/commit/05c4b22e69e823563d81bfe7b30a2d21574d0c45))

## [2.0.0-alpha.26](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.25...@exodus/headless@2.0.0-alpha.26) (2023-05-30)

### Features

- integrate feeMonitors into headless ([#1732](https://github.com/ExodusMovement/exodus-hydra/issues/1732)) ([5a4b9b4](https://github.com/ExodusMovement/exodus-hydra/commit/5a4b9b4e2e7b70ac550775860a3bf5474e21a4d0))

## [2.0.0-alpha.25](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.24...@exodus/headless@2.0.0-alpha.25) (2023-05-26)

### Features

- migrate connected origins to headless ([#1702](https://github.com/ExodusMovement/exodus-hydra/issues/1702)) ([7f6678e](https://github.com/ExodusMovement/exodus-hydra/commit/7f6678eabc5a66dbf11002f021bb700bec3d32f3))

## [2.0.0-alpha.24](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.23...@exodus/headless@2.0.0-alpha.24) (2023-05-26)

### Features

- emit extra payload on application create hook ([#1709](https://github.com/ExodusMovement/exodus-hydra/issues/1709)) ([23412f6](https://github.com/ExodusMovement/exodus-hydra/commit/23412f603cb36c1249d0ed8248a1e44742d5dac9))

## [2.0.0-alpha.23](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.22...@exodus/headless@2.0.0-alpha.23) (2023-05-24)

### Features

- add personal notes to headless ([#1676](https://github.com/ExodusMovement/exodus-hydra/issues/1676)) ([c658211](https://github.com/ExodusMovement/exodus-hydra/commit/c6582113b56953edbf68fd0f4d29f4ee802e8bf5))

### Bug Fixes

- handle market-history-new-assets ([#1657](https://github.com/ExodusMovement/exodus-hydra/issues/1657)) ([89ff868](https://github.com/ExodusMovement/exodus-hydra/commit/89ff868ade7def9dc1ae99555f069e1a0cfeacba))
- start geolocation at start ([#1669](https://github.com/ExodusMovement/exodus-hydra/issues/1669)) ([ecfd0f3](https://github.com/ExodusMovement/exodus-hydra/commit/ecfd0f3a74ebf2ed5bca53c67c55ec304df91f4c))

## [2.0.0-alpha.22](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.21...@exodus/headless@2.0.0-alpha.22) (2023-05-16)

### Features

- **headless:** bump geolocation ([#1642](https://github.com/ExodusMovement/exodus-hydra/issues/1642)) ([ff1d61b](https://github.com/ExodusMovement/exodus-hydra/commit/ff1d61b0b91ec54fe78f99a33ad987e3a0e54d65))

## [2.0.0-alpha.21](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.20...@exodus/headless@2.0.0-alpha.21) (2023-05-16)

### Features

- add mock address provider to headless ([#1637](https://github.com/ExodusMovement/exodus-hydra/issues/1637)) ([c331601](https://github.com/ExodusMovement/exodus-hydra/commit/c331601d7de43bab8f67c7d48905b11a54ffccad))
- disable kyc tests ([#1638](https://github.com/ExodusMovement/exodus-hydra/issues/1638)) ([b51cfaf](https://github.com/ExodusMovement/exodus-hydra/commit/b51cfafe2431ff99695f0fc74c9b7590f67fe427))

## [2.0.0-alpha.20](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.19...@exodus/headless@2.0.0-alpha.20) (2023-05-12)

### Features

- stop timers on remoteConfig.stop(), kyc.stop(), referrals.stop() ([#1593](https://github.com/ExodusMovement/exodus-hydra/issues/1593)) ([0f73363](https://github.com/ExodusMovement/exodus-hydra/commit/0f7336362cdc5a6f878109e6353ac241795e4fc6))

### Bug Fixes

- kyc tests ([#1619](https://github.com/ExodusMovement/exodus-hydra/issues/1619)) ([20da423](https://github.com/ExodusMovement/exodus-hydra/commit/20da423b98aa3b950e197b4a2290898c731c59b2))
- kyc tests (again) ([#1626](https://github.com/ExodusMovement/exodus-hydra/issues/1626)) ([0f12f89](https://github.com/ExodusMovement/exodus-hydra/commit/0f12f898691504aefffeaca0db2fd3dbe9740ff6))

## [2.0.0-alpha.19](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.18...@exodus/headless@2.0.0-alpha.19) (2023-05-08)

### ⚠ BREAKING CHANGES

- use revamped geolocation (#1559)

### Features

- add addressesProvider to headless ([#1540](https://github.com/ExodusMovement/exodus-hydra/issues/1540)) ([90e963a](https://github.com/ExodusMovement/exodus-hydra/commit/90e963aafa0bb855d8c857902feac37514985d4a))
- add kyc and referrals modules to headless ([#1539](https://github.com/ExodusMovement/exodus-hydra/issues/1539)) ([1a0cf7c](https://github.com/ExodusMovement/exodus-hydra/commit/1a0cf7c18cbbfc5f2b92d9720d9cbf17cd850214))

### Code Refactoring

- use revamped geolocation ([#1559](https://github.com/ExodusMovement/exodus-hydra/issues/1559)) ([4378d13](https://github.com/ExodusMovement/exodus-hydra/commit/4378d137a67e4836a45c72e6bfc79590d4b7ab20))

## [2.0.0-alpha.18](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.17...@exodus/headless@2.0.0-alpha.18) (2023-05-05)

### Bug Fixes

- announce that featureFlags writes to featureFlagAtoms ([#1548](https://github.com/ExodusMovement/exodus-hydra/issues/1548)) ([fefac86](https://github.com/ExodusMovement/exodus-hydra/commit/fefac86970ab11e85d530d8424ca9f3de86fed91))

## [2.0.0-alpha.17](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.16...@exodus/headless@2.0.0-alpha.17) (2023-05-05)

### ⚠ BREAKING CHANGES

- don't serialize port payloads (#1458)

### Features

- add feature-flags to headless ([#1516](https://github.com/ExodusMovement/exodus-hydra/issues/1516)) ([9d2da89](https://github.com/ExodusMovement/exodus-hydra/commit/9d2da895d4f58d34674b19d42fe3fd621d439f73))

### Code Refactoring

- don't serialize port payloads ([#1458](https://github.com/ExodusMovement/exodus-hydra/issues/1458)) ([9b98a28](https://github.com/ExodusMovement/exodus-hydra/commit/9b98a28b091146ad0dee631a236629f25a16b3e2))

## [2.0.0-alpha.16](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.15...@exodus/headless@2.0.0-alpha.16) (2023-05-04)

### Bug Fixes

- bump atoms in headless ([#1523](https://github.com/ExodusMovement/exodus-hydra/issues/1523)) ([7b6ca0b](https://github.com/ExodusMovement/exodus-hydra/commit/7b6ca0b19ccad9e33c9c0f0aac03feddad9d4cac))

## [2.0.0-alpha.15](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.14...@exodus/headless@2.0.0-alpha.15) (2023-05-04)

### ⚠ BREAKING CHANGES

- use readOnlyAtoms dependency processor (#1497)

### Features

- add geolocation to headless ([#1514](https://github.com/ExodusMovement/exodus-hydra/issues/1514)) ([44a8620](https://github.com/ExodusMovement/exodus-hydra/commit/44a8620249f8de2147dc073098b68f0562fb7287))
- use readOnlyAtoms dependency processor ([#1497](https://github.com/ExodusMovement/exodus-hydra/issues/1497)) ([b3b4866](https://github.com/ExodusMovement/exodus-hydra/commit/b3b4866084428496aeff30dcb14ec583d6f4d64f))

### Bug Fixes

- enabledAssets storage access ([#1519](https://github.com/ExodusMovement/exodus-hydra/issues/1519)) ([c4d9463](https://github.com/ExodusMovement/exodus-hydra/commit/c4d9463829b0015e70ce617e11940b1fea5bfbe6))

## [2.0.0-alpha.14](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.13...@exodus/headless@2.0.0-alpha.14) (2023-05-03)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.13](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.12...@exodus/headless@2.0.0-alpha.13) (2023-05-02)

### Features

- add rates monitor to headless ([#1470](https://github.com/ExodusMovement/exodus-hydra/issues/1470)) ([d214b9a](https://github.com/ExodusMovement/exodus-hydra/commit/d214b9a22ca0649bbd79e2c8f6d9592733c802d2))

### Bug Fixes

- get assetsModule from 'adapters' ([#1491](https://github.com/ExodusMovement/exodus-hydra/issues/1491)) ([b010cbd](https://github.com/ExodusMovement/exodus-hydra/commit/b010cbd319ffcd02d18a7492dc20e2d7ba7fe1c4))

## [2.0.0-alpha.12](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.11...@exodus/headless@2.0.0-alpha.12) (2023-05-02)

### Features

- add balances to headless ([#1379](https://github.com/ExodusMovement/exodus-hydra/issues/1379)) ([b5d6846](https://github.com/ExodusMovement/exodus-hydra/commit/b5d6846d86b9d83463ece51a2ef14c4fd898d438))

## [2.0.0-alpha.11](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.10...@exodus/headless@2.0.0-alpha.11) (2023-05-02)

### Features

- migrate locales atoms ([#1457](https://github.com/ExodusMovement/exodus-hydra/issues/1457)) ([e6f3a7f](https://github.com/ExodusMovement/exodus-hydra/commit/e6f3a7feb4319d8aa44032e27df746343fdb66eb))
- migrate market history module ([#1456](https://github.com/ExodusMovement/exodus-hydra/issues/1456)) ([3e64532](https://github.com/ExodusMovement/exodus-hydra/commit/3e64532b739ea802f0df841b7c030c2c912d57e8))

## [2.0.0-alpha.10](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.9...@exodus/headless@2.0.0-alpha.10) (2023-04-30)

### Features

- add pricingClient to headless ([#1439](https://github.com/ExodusMovement/exodus-hydra/issues/1439)) ([2a82a4c](https://github.com/ExodusMovement/exodus-hydra/commit/2a82a4c663b542178580908aaaff840524d55369))
- attach wallet account atoms ([#1437](https://github.com/ExodusMovement/exodus-hydra/issues/1437)) ([2648699](https://github.com/ExodusMovement/exodus-hydra/commit/264869986c175091e6bc7c48e852946bd60911d6))

## [2.0.0-alpha.9](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.8...@exodus/headless@2.0.0-alpha.9) (2023-04-26)

### Features

- add available-assets to headless ([#1361](https://github.com/ExodusMovement/exodus-hydra/issues/1361)) ([900d142](https://github.com/ExodusMovement/exodus-hydra/commit/900d142018ff112f36ef0f7ef53cf5020020e3ca))

## [2.0.0-alpha.8](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.7...@exodus/headless@2.0.0-alpha.8) (2023-04-25)

### Features

- add enabled-assets to headless ([#1235](https://github.com/ExodusMovement/exodus-hydra/issues/1235)) ([a808b75](https://github.com/ExodusMovement/exodus-hydra/commit/a808b750bd911c33241ae710fbf8d8ba7e2073a6))
- add lifecycle docs ([#1313](https://github.com/ExodusMovement/exodus-hydra/issues/1313)) ([df18faa](https://github.com/ExodusMovement/exodus-hydra/commit/df18faa9c341404c2feaadf51ec46236c54e2f15))
- add remoteConfig module ([#1370](https://github.com/ExodusMovement/exodus-hydra/issues/1370)) ([ebc888d](https://github.com/ExodusMovement/exodus-hydra/commit/ebc888d6440c509a19dd6c9c600033fd41128ad7))
- add support for plugins ([#1351](https://github.com/ExodusMovement/exodus-hydra/issues/1351)) ([fac0e2a](https://github.com/ExodusMovement/exodus-hydra/commit/fac0e2a727b0e71ad5f0619b8457c7e80612f707))

## [2.0.0-alpha.7](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.6...@exodus/headless@2.0.0-alpha.7) (2023-04-24)

### ⚠ BREAKING CHANGES

- pass compatibility modes config to wallet (#1223)

### Features

- add blockchain metadata to headless ([#1293](https://github.com/ExodusMovement/exodus-hydra/issues/1293)) ([04390a7](https://github.com/ExodusMovement/exodus-hydra/commit/04390a71cb01744cd427f470735fa0748b9157ca))
- add namespaceStorage preprocessor ([#1322](https://github.com/ExodusMovement/exodus-hydra/issues/1322)) ([95f403e](https://github.com/ExodusMovement/exodus-hydra/commit/95f403e59c87f90901247619c727496ebac0a399))
- pass compatibility modes config to wallet ([#1223](https://github.com/ExodusMovement/exodus-hydra/issues/1223)) ([b49b640](https://github.com/ExodusMovement/exodus-hydra/commit/b49b64097af7969e210e5ecf5395ee7f40a13eac))

## [2.0.0-alpha.6](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.5...@exodus/headless@2.0.0-alpha.6) (2023-04-20)

### Features

- add walletAccounts in headless ([#1184](https://github.com/ExodusMovement/exodus-hydra/issues/1184)) ([8d9c93d](https://github.com/ExodusMovement/exodus-hydra/commit/8d9c93d86173476211d596e883a72b51b645e866))

## [2.0.0-alpha.5](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.4...@exodus/headless@2.0.0-alpha.5) (2023-04-20)

### Features

- force restart on import ([#1297](https://github.com/ExodusMovement/exodus-hydra/issues/1297)) ([3900196](https://github.com/ExodusMovement/exodus-hydra/commit/39001966ce7d962ddde9df8aa3b93619053569f8))
- **headless:** clear storage when seed not present ([#1300](https://github.com/ExodusMovement/exodus-hydra/issues/1300)) ([c3c76f5](https://github.com/ExodusMovement/exodus-hydra/commit/c3c76f5953d91e5ef308b129f1bb2fec0dc41500))
- unlock encrypted storage on wallet unlock ([#1304](https://github.com/ExodusMovement/exodus-hydra/issues/1304)) ([09ea5f2](https://github.com/ExodusMovement/exodus-hydra/commit/09ea5f20ff9547557f59d4c416cee3291f348fdf))

## [2.0.0-alpha.4](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.3...@exodus/headless@2.0.0-alpha.4) (2023-04-13)

**Note:** Version bump only for package @exodus/headless

## [2.0.0-alpha.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.2...@exodus/headless@2.0.0-alpha.3) (2023-04-11)

### Features

- export subscribe/unsubscribe ([#1161](https://github.com/ExodusMovement/exodus-hydra/issues/1161)) ([7da465f](https://github.com/ExodusMovement/exodus-hydra/commit/7da465fc1734fd0818a55ff740704adb8c6ae222))

## [2.0.0-alpha.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0-alpha.1...@exodus/headless@2.0.0-alpha.2) (2023-04-10)

### Features

- restart reason ([#1163](https://github.com/ExodusMovement/exodus-hydra/issues/1163)) ([d2b10c7](https://github.com/ExodusMovement/exodus-hydra/commit/d2b10c71229078f52883badb5634b377c61b8b1e))

## [2.0.0-alpha.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@2.0.0...@exodus/headless@2.0.0-alpha.1) (2023-04-05)

### Features

- backup after restore ([#1123](https://github.com/ExodusMovement/exodus-hydra/issues/1123)) ([c08ece2](https://github.com/ExodusMovement/exodus-hydra/commit/c08ece22d8a80e995a0249abadcc20765350840d))

## [2.0.0-alpha.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@1.1.2...@exodus/headless@2.2.0-alpha.0) (2023-04-04)

### ⚠ BREAKING CHANGES

- pass seed storage adapter to wallet (#1066)

### Features

- pass seed storage adapter to wallet ([#1066](https://github.com/ExodusMovement/exodus-hydra/issues/1066)) ([d3f57a3](https://github.com/ExodusMovement/exodus-hydra/commit/d3f57a32f51b3d29a851ed497797ab585c0ad104))

## [1.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@1.1.1...@exodus/headless@1.1.2) (2023-03-28)

**Note:** Version bump only for package @exodus/headless

## [1.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/headless@1.1.0...@exodus/headless@1.1.1) (2023-03-28)

**Note:** Version bump only for package @exodus/headless

### Features

- chore(headless): bump wallet-compatibility-modes [#1058](https://github.com/ExodusMovement/exodus-hydra/issues/1058)

## 1.1.0 (2023-03-28)

### Features

- add headless module ([#996](https://github.com/ExodusMovement/exodus-hydra/issues/996)) ([0ea954e](https://github.com/ExodusMovement/exodus-hydra/commit/0ea954e378f1afd1881ddcdde63546772157327e))
