import type { BalancesAtomValue } from '../types.js'
import { createInMemoryAtom } from '@exodus/atoms'

// oxlint-disable-next-line @exodus/oxlint-plugin-hydra/in-memory-atom-default-value
const createBalancesAtom = () => createInMemoryAtom<BalancesAtomValue>()

export default createBalancesAtom
