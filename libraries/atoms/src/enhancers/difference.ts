import type { AnyAtom, Atom, AtomValue, Listener } from '../utils/types.js'

type Diff<T> = { previous: T | undefined; current: T }

type NonInitialDiff<T> = { previous: T; current: T }

type Options = {
  skipInitial?: boolean
}

type DiffForOptions<T, O extends Options | undefined> = O extends {
  skipInitial: true
}
  ? NonInitialDiff<T>
  : Diff<T>

const difference = <A extends AnyAtom, O extends Options | undefined = undefined>(
  atom: A,
  options?: O
): Omit<A, 'observe'> & { observe: Atom<DiffForOptions<AtomValue<A>, O>>['observe'] } => {
  type T = AtomValue<A>
  const observe = (callback: Listener<DiffForOptions<T, O>>) => {
    let prev: T | undefined
    let initialValueAssigned = false

    const selector = (value: T): Diff<T> => {
      const p = prev
      prev = value
      return { previous: p, current: value }
    }

    return atom.observe((value: T) => {
      const diffWrappedValue = selector(value)
      if (options?.skipInitial && !initialValueAssigned) {
        initialValueAssigned = true
        return
      }

      return callback(diffWrappedValue as DiffForOptions<T, O>)
    })
  }

  return {
    ...atom,
    observe,
  }
}

export default difference
