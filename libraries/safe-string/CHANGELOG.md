# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.5.2](https://github.com/ExodusMovement/exodus/compare/@exodus/safe-string@1.5.1...@exodus/safe-string@1.5.2) (2026-12-07)

### Bug Fixes

- **pay-client:** report HttpError with a safe name and hint ([#50418](https://github.com/ExodusMovement/exodus/issues/50418)) ([d993158](https://github.com/ExodusMovement/exodus/commit/d99315837769f931173c2c46c9bba48eb3a33785))

## [1.5.1](https://github.com/ExodusMovement/exodus/compare/@exodus/safe-string@1.5.0...@exodus/safe-string@1.5.1) (2026-10-13)

**Note:** Version bump only for package @exodus/safe-string

## [1.5.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.4.1...@exodus/safe-string@1.5.0) (2026-05-18)

### ⚠ BREAKING CHANGES

- remove trace ID capturing (#15335)

### Features

- **safe-string:** allowlist common HTTP status codes ([#16606](https://github.com/ExodusMovement/exodus-hydra/issues/16606)) ([22a5226](https://github.com/ExodusMovement/exodus-hydra/commit/22a522630e02a13d7b49381c35a5970ac92f9090))

### Code Refactoring

- remove trace ID capturing ([#15335](https://github.com/ExodusMovement/exodus-hydra/issues/15335)) ([7e776c9](https://github.com/ExodusMovement/exodus-hydra/commit/7e776c9f719f4ad92337a0ae0c2db6ba81075514))

## [1.4.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.4.0...@exodus/safe-string@1.4.1) (2026-02-17)

### Bug Fixes

- fix(errors): preserve HttpError name and hint in SafeError telemetry (#15280)

## [1.4.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.3.0...@exodus/safe-string@1.4.0) (2026-01-12)

### Features

- feat: add `captureTraceId` utility (#14885)

## [1.3.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.3.0...@exodus/safe-string@1.3.1) (2025-12-03)

**Note:** Version bump only for package @exodus/safe-string

## [1.3.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.2.1...@exodus/safe-string@1.3.0) (2025-11-18)

### Features

- feat: add `SafeString` type (#14414)

## [1.2.1](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.2.0...@exodus/safe-string@1.2.1) (2025-10-24)

### Bug Fixes

- fix(safe-string): insert two missing ethereum-api error strings (#14217)

## [1.2.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.1.0...@exodus/safe-string@1.2.0) (2025-08-04)

### Features

- feat: support interpolating non-dynamic safeString into safeString on parse (#13003)

## [1.1.0](https://github.com/ExodusMovement/exodus-hydra/compare/@exodus/safe-string@1.0.0...@exodus/safe-string@1.1.0) (2025-06-13)

### Features

- feat(SafeString): add seedless errors (#12874)
