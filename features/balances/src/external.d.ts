declare module '@exodus/core-selectors/utils/memoize.js' {
  export function memoizeByAssetSource<R>(
    fn: (source: { assetName: string; walletAccount: string }) => R
  ): typeof fn
}

declare module 'make-concurrent' {
  export default function makeConcurrent<Args extends readonly unknown[], Result>(
    fn: (...args: Args) => Result,
    options?: { concurrency?: number }
  ): (...args: Args) => Promise<Awaited<Result>>
}
