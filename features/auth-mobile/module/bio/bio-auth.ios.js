import { safeString } from '@exodus/safe-string'
import { BiometryChangedError, DeviceAuthenticationFailedError } from '../utils/errors.js'

class BioAuth {
  #auth
  #errorTracking

  constructor({ auth, errorTracking }) {
    this.#auth = auth
    this.#errorTracking = errorTracking
  }

  authenticate = async () => {
    try {
      // loading the bioAuthTrigger will trigger the keychain security
      // if the user approves, it will succeed, if not it will throw
      const value = await this.#auth.getBioAuthTrigger()

      if (value === undefined) {
        await this.#auth.disableBioAuth()
        throw new BiometryChangedError()
      }

      return true
    } catch (e) {
      if (e instanceof BiometryChangedError) throw e

      return this.#handleReadFailure(e?.code)
    }
  }

  authenticatePasscode = async () => {
    try {
      if ((await this.#auth.getDeviceAuthPasscodeTrigger()) === true) return true
    } catch (error) {
      return this.#handleReadFailure(error?.code)
    }

    return this.#handleReadFailure('passcode-trigger-unavailable')
  }

  #handleReadFailure = (code) => {
    void this.#auth.refreshDeviceAuth()
    if (String(code) === '-128') return false

    const error = new DeviceAuthenticationFailedError(code)
    void this.#errorTracking.track({ namespace: safeString`auth-mobile`, error }).catch(() => {})
    throw error
  }

  stop = () => {}
}

const createBioAuth = (deps) => new BioAuth(deps)

const bioAuthDefinition = {
  id: 'bioAuth',
  type: 'module',
  factory: createBioAuth,
  dependencies: ['auth', 'errorTracking'],
  public: true,
}

export default bioAuthDefinition
