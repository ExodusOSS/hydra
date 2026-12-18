# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.7.0](https://github.com/ExodusMovement/exodus/compare/@exodus/error-tracking@3.6.1...@exodus/error-tracking@3.7.0) (2026-11-26)

### Features

- **error-tracking:** let a caller keep an error out of remote tracking ([#49944](https://github.com/ExodusMovement/exodus/issues/49944)) ([369be3a](https://github.com/ExodusMovement/exodus/commit/369be3a6c1d0b51b2fd50b1b4ed491c2b8ea61e1))

## [3.6.1](https://github.com/ExodusMovement/exodus/compare/@exodus/error-tracking@3.6.0...@exodus/error-tracking@3.6.1) (2026-10-09)

**Note:** Version bump only for package @exodus/error-tracking

## [3.6.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.5.0...@exodus/error-tracking@3.6.0) (2026-06-23)

### Features

- disable tracking in Dev ([#17297](https://github.com/ExodusMovement/exodus-hydra/issues/17297)) ([8fcc592](https://github.com/ExodusMovement/exodus-hydra/commit/8fcc5921fb88704735aecc299bbe16fb27362cce))

## [3.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.4.0...@exodus/error-tracking@3.5.0) (2026-05-13)

### Features

- feat: enable tracking errors in dev (#16510)

## [3.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.3.2...@exodus/error-tracking@3.4.0) (2026-04-03)

### Features

- feat: add `unsafe__errorTracking` module (#15400)

## [3.3.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.3.1...@exodus/error-tracking@3.3.2) (2026-02-12)

### Bug Fixes

- fix(error-tracking): capture stack before logging it (#15184)

## [3.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.3.0...@exodus/error-tracking@3.3.1) (2026-02-10)

**Note:** Version bump only for package @exodus/error-tracking

## [3.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.2.0...@exodus/error-tracking@3.3.0) (2025-11-20)

### Features

- feat: allow exporting `traceId` in errors context (#14099)

## [3.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.1.2...@exodus/error-tracking@3.2.0) (2025-10-14)

### Features

- feat: support capturing error context (#13933)

## [3.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.1.1...@exodus/error-tracking@3.1.2) (2025-09-09)

### Bug Fixes

- fix: respect ab-testing variant for sentry [2] (#13783)

## [3.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.1.0...@exodus/error-tracking@3.1.1) (2025-08-25)

### Bug Fixes

- fix: pass through experiment id, make naming less confusing (#13685)

## [3.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.0.1...@exodus/error-tracking@3.1.0) (2025-08-25)

### Features

- feat: support sentry rollout for funded wallets in separate experiment (#13679)

## [3.0.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@3.0.0...@exodus/error-tracking@3.0.1) (2025-08-21)

### Bug Fixes

- fix: respect ab-testing variant for sentry (#13655)

## [3.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@2.2.0...@exodus/error-tracking@3.0.0) (2025-07-01)

### ⚠ BREAKING CHANGES

- merge errorTracking.track/trackRemote, enable/disable remote tracking based on config (#13038)

### Features

- feat!: merge errorTracking.track/trackRemote, enable/disable remote tracking based on config (#13038)

## [2.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@2.1.0...@exodus/error-tracking@2.2.0) (2025-06-23)

### Features

- feat: bump `@exodus/sentry-client` to v6 (#12992)

## [2.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@2.0.0...@exodus/error-tracking@2.1.0) (2025-06-04)

### Features

- feat: bump `@exodus/sentry-client` to 5.0.0 (#12792)

### Bug Fixes

- fix: update @exodus/errors (#12627)

## [2.0.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.5.1...@exodus/error-tracking@2.0.0) (2025-04-09)

### ⚠ BREAKING CHANGES

- require `error` to be `Error` instances (#11965)

### Features

- feat!: require `error` to be `Error` instances (#11965)

### Bug Fixes

- fix: make `context` parameter optional in type definitions (#11975)

## [1.5.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.5.0...@exodus/error-tracking@1.5.1) (2025-03-13)

**Note:** Version bump only for package @exodus/error-tracking

## [1.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.4.1...@exodus/error-tracking@1.5.0) (2025-02-27)

### Features

- feat: update @exodus/errors for latest SafeError (#11608)

## [1.4.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.4.0...@exodus/error-tracking@1.4.1) (2025-02-21)

### Bug Fixes

- fix: skip exporting most reports if wallet doesn't exist (#11553)

## [1.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.3.1...@exodus/error-tracking@1.4.0) (2025-02-18)

### Features

- move report.errorTracking to report.errors ([#11431](https://github.com/ExodusMovement/exodus-hydra/issues/11431)) ([d63b4e3](https://github.com/ExodusMovement/exodus-hydra/commit/d63b4e35660ce200da53cb8b035a20a24ce15508))

## [1.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.3.0...@exodus/error-tracking@1.3.1) (2025-01-09)

### License

- license: re-license under MIT license (#11022)

## [1.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.2.1...@exodus/error-tracking@1.3.0) (2024-10-03)

### Features

- add error tracking API types ([#9579](https://github.com/ExodusMovement/exodus-hydra/issues/9579)) ([317e40b](https://github.com/ExodusMovement/exodus-hydra/commit/317e40bde1007f7d192379ab390e3aed0a6ebd1a))
- use atoms v9 ([#9651](https://github.com/ExodusMovement/exodus-hydra/issues/9651)) ([524aa61](https://github.com/ExodusMovement/exodus-hydra/commit/524aa61f69c81e6ac00b2f94ea830688a105b3e4))

## [1.2.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.2.0...@exodus/error-tracking@1.2.1) (2024-08-13)

**Note:** Version bump only for package @exodus/error-tracking

## [1.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.1.3...@exodus/error-tracking@1.2.0) (2024-08-08)

### Features

- **error-tracking:** add remote error tracking api node ([#8169](https://github.com/ExodusMovement/exodus-hydra/issues/8169)) ([5a2d702](https://github.com/ExodusMovement/exodus-hydra/commit/5a2d702126d81bfb934c2598b732e62d23370f03))

## [1.1.3](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.1.2...@exodus/error-tracking@1.1.3) (2024-07-25)

### Bug Fixes

- migrate definitions ([#8030](https://github.com/ExodusMovement/exodus-hydra/issues/8030)) ([d2dfde5](https://github.com/ExodusMovement/exodus-hydra/commit/d2dfde55dfa843eb52842f64b3aac3a6f9a59069))

## [1.1.2](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.1.1...@exodus/error-tracking@1.1.2) (2024-07-18)

**Note:** Version bump only for package @exodus/error-tracking

## [1.1.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.1.0...@exodus/error-tracking@1.1.1) (2024-07-12)

### Bug Fixes

- Add missing is-empty.js file when publish ([#7821](https://github.com/ExodusMovement/exodus-hydra/issues/7821)) ([b2996cc](https://github.com/ExodusMovement/exodus-hydra/commit/b2996cc2cc8591a7b4dc21b4508429d0b962c101))

## [1.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/error-tracking@1.0.0...@exodus/error-tracking@1.1.0) (2024-07-12)

### Features

- add errorTracking feature to sdk ([#7670](https://github.com/ExodusMovement/exodus-hydra/issues/7670)) ([34dbc5c](https://github.com/ExodusMovement/exodus-hydra/commit/34dbc5c1f0b94ef4213dfaec788790c475eb962c)), closes [#7708](https://github.com/ExodusMovement/exodus-hydra/issues/7708)
- **error-tracking:** adds errorTracking module + namespaced preprocessor ([#7603](https://github.com/ExodusMovement/exodus-hydra/issues/7603)) ([aa7f8d7](https://github.com/ExodusMovement/exodus-hydra/commit/aa7f8d75aad88f83495c963f7271331a87181467)), closes [#7708](https://github.com/ExodusMovement/exodus-hydra/issues/7708)
