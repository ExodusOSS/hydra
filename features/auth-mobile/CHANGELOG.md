# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.10.0](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.8...@exodus/auth-mobile@6.10.0) (2026-11-20)

### Features

- **auth-mobile:** add passcode-only device auth trigger ([#49704](https://github.com/ExodusMovement/exodus/issues/49704)) ([a304d64](https://github.com/ExodusMovement/exodus/commit/a304d643b5b51fa531036e86a5ebeb5e2b38a5bd))

## [6.9.8](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.7...@exodus/auth-mobile@6.9.8) (2026-11-13)

### Bug Fixes

- **auth-mobile:** leave no passcode behind when the first write fails ([#49231](https://github.com/ExodusMovement/exodus/issues/49231)) ([25f1eca](https://github.com/ExodusMovement/exodus/commit/25f1eca1cbcfb920bcfd34104617581bb8b04f5e))

## [6.9.7](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.6...@exodus/auth-mobile@6.9.7) (2026-11-13)

### Bug Fixes

- **auth-mobile:** record restored and disabled transitions ([#47815](https://github.com/ExodusMovement/exodus/issues/47815)) ([a02dae4](https://github.com/ExodusMovement/exodus/commit/a02dae42ec936a3d67494328c56a46a3d7fe99ca))
- **auth-mobile:** tolerate an undecryptable passcode entry ([#49055](https://github.com/ExodusMovement/exodus/issues/49055)) ([da77164](https://github.com/ExodusMovement/exodus/commit/da77164873c3c214efc4303d4abff2ae4f27784f))

## [6.9.6](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.5...@exodus/auth-mobile@6.9.6) (2026-10-07)

### Bug Fixes

- **auth-mobile:** expose device lock in safe reports ([#46571](https://github.com/ExodusMovement/exodus/issues/46571)) ([7959dd2](https://github.com/ExodusMovement/exodus/commit/7959dd213149927d7c358b1a3ca0ed29ebb3bfce))
- **auth-mobile:** open the wallet as-is when device auth was removed from the OS ([#45358](https://github.com/ExodusMovement/exodus/issues/45358)) ([f7e43b9](https://github.com/ExodusMovement/exodus/commit/f7e43b92c3f6989a447b11701e10460d3209508e))

## [6.9.5](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.4...@exodus/auth-mobile@6.9.5) (2026-09-25)

### Bug Fixes

- **auth-mobile:** report iOS authentication failures ([#45814](https://github.com/ExodusMovement/exodus/issues/45814)) ([ca80ebc](https://github.com/ExodusMovement/exodus/commit/ca80ebca6c2571ce52709a11d1a8db5bde0fbc6d))

## [6.9.4](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.3...@exodus/auth-mobile@6.9.4) (2026-09-21)

### Bug Fixes

- **auth-mobile:** serialize authentication transitions ([#45292](https://github.com/ExodusMovement/exodus/issues/45292)) ([7d4be73](https://github.com/ExodusMovement/exodus/commit/7d4be734003663c737b2855e8bbf993b2f55b978))

## [6.9.3](https://github.com/ExodusMovement/exodus/compare/@exodus/auth-mobile@6.9.2...@exodus/auth-mobile@6.9.3) (2026-09-16)

### Bug Fixes

- **auth:** tolerate an undecryptable deviceAuth keychain flag ([#45070](https://github.com/ExodusMovement/exodus/issues/45070)) ([3b4b3fa](https://github.com/ExodusMovement/exodus/commit/3b4b3fa48e282d9229a9ebd74f3fda282f419891))

## [6.9.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.9.1...@exodus/auth-mobile@6.9.2) (2026-07-08)

### Bug Fixes

- fail fast on failure to write auth trigger ([#17493](https://github.com/ExodusMovement/exodus-hydra/issues/17493)) ([d7a5e3d](https://github.com/ExodusMovement/exodus-hydra/commit/d7a5e3d02a28525eade65d34006af6b05ff75f8e))

## [6.9.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.9.0...@exodus/auth-mobile@6.9.1) (2026-05-25)

### Bug Fixes

- **auth-mobile:** cancel the in-flight Android BiometricPrompt in bio.stop() ([#16539](https://github.com/ExodusMovement/exodus-hydra/issues/16539)) ([20d019e](https://github.com/ExodusMovement/exodus-hydra/commit/20d019edd498fc775af9fec7da88408583e0a693))

## [6.9.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.8.0...@exodus/auth-mobile@6.9.0) (2026-04-08)

### Features

- feat: bump @exodus/react-native-keychain to ^9.2.3 (#15900)

## [6.8.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.7.0...@exodus/auth-mobile@6.8.0) (2026-01-15)

### Features

- feat: expose can use device auth (#14931)

## [6.7.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.6.1...@exodus/auth-mobile@6.7.0) (2026-01-15)

### Features

- feat: support fallback to device code in bio auth (#14688)

## [6.6.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.6.0...@exodus/auth-mobile@6.6.1) (2025-12-31)

### Bug Fixes

- fix(mobile-auth,application): rename auth.removePin, auth.clear, application.import event logs (#14777)

## [6.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.5.1...@exodus/auth-mobile@6.6.0) (2025-10-21)

### Features

- feat: replace react-native-touch-id with react-native-biometrics (#14169)

## [6.5.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.5.0...@exodus/auth-mobile@6.5.1) (2025-10-20)

### Bug Fixes

- fix: biometrics on Android can be bypassed by pressing cancel (#14132)

## [6.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.4.1...@exodus/auth-mobile@6.5.0) (2025-07-18)

### Features

- feat: lifecycle hook priority (#13200)

## [6.4.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.4.0...@exodus/auth-mobile@6.4.1) (2025-06-27)

### Bug Fixes

- fix(application,auth-mobile): await recording event logs (#13017)

## [6.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.3.0...@exodus/auth-mobile@6.4.0) (2025-06-24)

### Features

- feat: event recordings for restore / pin flows (#12973)

## [6.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.1.0...@exodus/auth-mobile@6.3.0) (2025-05-12)

### Features

- feat: move auth-mobile config default usage to /module/auth (#12273)

- feat: switch auth-mobile to ESM (#12252)

### Bug Fixes

- fix: make auth-mobile/module/auth Node.js-compatible (#12253)

- fix: mixed up touch id titles (#12340)

## [6.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.1.0...@exodus/auth-mobile@6.2.0) (2025-05-08)

### Features

- feat: move auth-mobile config default usage to /module/auth (#12273)

- feat: switch auth-mobile to ESM (#12252)

### Bug Fixes

- fix: make auth-mobile/module/auth Node.js-compatible (#12253)

## [6.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@6.0.0...@exodus/auth-mobile@6.1.0) (2025-03-26)

### Features

- feat: auth report node (#11876)

## [6.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@5.0.0...@exodus/auth-mobile@6.0.0) (2024-12-20)

### ⚠ BREAKING CHANGES

- **auth-mobile:** forward keyPrefix from feature config (#10822)

### Features

- feat(auth-mobile)!: forward keyPrefix from feature config (#10822)

### License

- license: re-license under MIT license (#10599)

## [5.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@4.0.2...@exodus/auth-mobile@5.0.0) (2024-11-05)

### ⚠ BREAKING CHANGES

- use @exodus/react-native-biometrics for android bio authentication (#10313)

### Features

- use @exodus/react-native-biometrics for android bio authentication ([#10313](https://github.com/ExodusMovement/exodus-hydra/issues/10313)) ([5bd6dba](https://github.com/ExodusMovement/exodus-hydra/commit/5bd6dbae8aa37f452db72a539de919b269e7e9e6))
- use atoms v9 ([#9651](https://github.com/ExodusMovement/exodus-hydra/issues/9651)) ([524aa61](https://github.com/ExodusMovement/exodus-hydra/commit/524aa61f69c81e6ac00b2f94ea830688a105b3e4))

## [4.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@4.0.1...@exodus/auth-mobile@4.0.2) (2024-09-09)

**Note:** Version bump only for package @exodus/auth-mobile

## [4.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@4.0.0...@exodus/auth-mobile@4.0.1) (2024-08-16)

**Note:** Version bump only for package @exodus/auth-mobile

## [4.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.3.0...@exodus/auth-mobile@4.0.0) (2024-08-08)

### ⚠ BREAKING CHANGES

- Pixel decryption padding bug (#8279)

### Bug Fixes

- Pixel decryption padding bug ([#8279](https://github.com/ExodusMovement/exodus-hydra/issues/8279)) ([d44ff91](https://github.com/ExodusMovement/exodus-hydra/commit/d44ff91676ff84aec61524a631a700a75148045e))

## [3.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.2.0...@exodus/auth-mobile@3.3.0) (2024-08-06)

### Features

- **auth-mobile:** add missing selector ([#8227](https://github.com/ExodusMovement/exodus-hydra/issues/8227)) ([853681b](https://github.com/ExodusMovement/exodus-hydra/commit/853681b94f6c8962998d2a6ef88a0603e4113bd4))

## [3.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.1.2...@exodus/auth-mobile@3.2.0) (2024-08-06)

### Features

- **auth-mobile:** redux module ([#8220](https://github.com/ExodusMovement/exodus-hydra/issues/8220)) ([165efa4](https://github.com/ExodusMovement/exodus-hydra/commit/165efa402e741f279a756b0402b8f674fa8d90bf))

## [3.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.1.1...@exodus/auth-mobile@3.1.2) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [3.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.1.0...@exodus/auth-mobile@3.1.1) (2024-07-18)

**Note:** Version bump only for package @exodus/auth-mobile

## [3.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.0.2...@exodus/auth-mobile@3.1.0) (2024-03-28)

### Features

- expose hasPin ([#6304](https://github.com/ExodusMovement/exodus-hydra/issues/6304)) ([736b35b](https://github.com/ExodusMovement/exodus-hydra/commit/736b35b17e218acbbc4c560636b963e8f8b54274))

## [3.0.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.0.1...@exodus/auth-mobile@3.0.2) (2023-08-18)

### Bug Fixes

- auth.clear, disableBioAuth ([#3435](https://github.com/ExodusMovement/exodus-hydra/issues/3435)) ([af419c3](https://github.com/ExodusMovement/exodus-hydra/commit/af419c3185c1597421bad90bae89a520339c28f4))

## [3.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@3.0.0...@exodus/auth-mobile@3.0.1) (2023-07-31)

### Bug Fixes

- correctly throw biometry changed error ([#3035](https://github.com/ExodusMovement/exodus-hydra/issues/3035)) ([eb2a761](https://github.com/ExodusMovement/exodus-hydra/commit/eb2a761202e46d5c9745c13f1e0e779fde677868))

## [3.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@2.0.0...@exodus/auth-mobile@3.0.0) (2023-07-26)

### ⚠ BREAKING CHANGES

- export exodus.auth.get(), kill exodus.auth.getBiometry() (#2923)

### Features

- export exodus.auth.get(), kill exodus.auth.getBiometry() ([#2923](https://github.com/ExodusMovement/exodus-hydra/issues/2923)) ([512c009](https://github.com/ExodusMovement/exodus-hydra/commit/512c009bd9824904aac7c3944068042a79fcd703))

## [2.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@1.2.0...@exodus/auth-mobile@2.0.0) (2023-07-10)

### ⚠ BREAKING CHANGES

- pass in authentication prompt (#2474)

### Features

- pass in authentication prompt ([#2474](https://github.com/ExodusMovement/exodus-hydra/issues/2474)) ([e839676](https://github.com/ExodusMovement/exodus-hydra/commit/e839676c6875df1e8b6ac08ee986b7c5da04609e))

## [1.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/auth-mobile@1.1.0...@exodus/auth-mobile@1.2.0) (2023-07-10)

### Features

- expose `getBiometry` and don't assume key separator ([#2463](https://github.com/ExodusMovement/exodus-hydra/issues/2463)) ([a319dea](https://github.com/ExodusMovement/exodus-hydra/commit/a319dea5d48f30ac289e928ea54f876e90ab3c8c))

## 1.1.0 (2023-07-06)

### Features

- add app process module ([#50](https://github.com/ExodusMovement/exodus-hydra/issues/50)) ([7b4f8c9](https://github.com/ExodusMovement/exodus-hydra/commit/7b4f8c98ac4d1fa76d6c315b47d4141e8d0c16f4))
- add auth module ([#39](https://github.com/ExodusMovement/exodus-hydra/issues/39)) ([8a11e29](https://github.com/ExodusMovement/exodus-hydra/commit/8a11e29d9df096e9a763103bfec381b653abc58d))
- add auto lock plugin ([#54](https://github.com/ExodusMovement/exodus-hydra/issues/54)) ([c1043c5](https://github.com/ExodusMovement/exodus-hydra/commit/c1043c5a10699ce87b72c62c8508997669062377))
- add locking screen ([#41](https://github.com/ExodusMovement/exodus-hydra/issues/41)) ([a280505](https://github.com/ExodusMovement/exodus-hydra/commit/a280505a90816f3f844dce45dcb22d0ff9db19bd))
- secure with biometrics ([#49](https://github.com/ExodusMovement/exodus-hydra/issues/49)) ([10e8c01](https://github.com/ExodusMovement/exodus-hydra/commit/10e8c013a30a7ac0e1fbb43edcf1cb6cb25d9d30))
