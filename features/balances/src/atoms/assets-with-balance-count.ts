import type { ReadonlyAtom } from '@exodus/atoms'
import { compute } from '@exodus/atoms'

const createAssetsWithBalanceCountAtom = ({
  assetNamesWithBalanceAtom,
}: {
  assetNamesWithBalanceAtom: ReadonlyAtom<Set<string>>
}) => {
  const selector = (assetNamesWithBalance: Set<string>) => assetNamesWithBalance.size
  return compute({ atom: assetNamesWithBalanceAtom, selector })
}

export default createAssetsWithBalanceCountAtom
