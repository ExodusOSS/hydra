import type { AnyAtom, Unsubscribe } from '../utils/types.js'

type Params<T> = {
  atom: AnyAtom<T>
  predicate: (value: T) => boolean
  rejectAfter?: number
}

type UnobservablePromise<T> = Promise<T> & { unobserve: () => void }

const waitUntil = <T>({ atom, predicate, rejectAfter }: Params<T>): UnobservablePromise<T> => {
  let unobserve: Unsubscribe
  let timeout: ReturnType<typeof setTimeout>
  const promise = new Promise<T>((resolve, reject) => {
    unobserve = atom.observe((v) => {
      let matches: boolean
      try {
        matches = predicate(v)
      } catch (error) {
        clearTimeout(timeout)
        unobserve()
        reject(error)
        return
      }

      if (matches) {
        clearTimeout(timeout)
        unobserve()
        resolve(v)
      }
    })

    if (rejectAfter) {
      timeout = setTimeout(() => {
        unobserve()
        reject(new Error('rejected by timeout'))
      }, rejectAfter)
    }
  })

  void Object.defineProperty(promise, 'unobserve', {
    value: () => {
      unobserve()
      clearTimeout(timeout)
    },
    writable: false,
  })

  return promise as UnobservablePromise<T>
}

export default waitUntil
