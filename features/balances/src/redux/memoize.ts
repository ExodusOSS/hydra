// oxlint-disable-next-line no-restricted-imports -- Preserve the existing selector cache behavior.
import lodash from 'lodash'

// Keep lodash's cache type out of public selector declarations.
const memoize: <Fn extends (...args: never[]) => void>(
  fn: Fn,
  resolver?: (...args: Parameters<Fn>) => string
) => Fn = lodash.memoize // oxlint-disable-line @exodus/oxlint-plugin-restricted-imports/prefer-basic-utils

export default memoize
