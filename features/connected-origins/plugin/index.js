import { createAtomObserver } from '@exodus/atoms'

const createConnectedOriginsPlugin = ({
  port,
  connectedOrigins,
  connectedOriginsAtom,
  enabledWalletAccountsAtom,
  logger,
}) => {
  const connectedOriginsAtomObserver = createAtomObserver({
    port,
    atom: connectedOriginsAtom,
    event: 'connectedOrigins',
  })

  // Wallet account writes wait for this observer, so it must never reject
  const updateConnectedAccounts = async () => {
    try {
      await connectedOrigins.updateConnectedAccounts()
    } catch (error) {
      logger.warn('failed to update connected accounts', error)
    }
  }

  let unsubscribe

  const onLoad = ({ isLocked }) => {
    if (isLocked) return

    connectedOriginsAtomObserver.start()
  }

  const onUnlock = async () => {
    connectedOriginsAtomObserver.start()
    unsubscribe = enabledWalletAccountsAtom.observe(updateConnectedAccounts)
  }

  const onClear = async () => {
    await connectedOrigins.clear()
  }

  const onStop = () => {
    connectedOriginsAtomObserver.unregister()
    unsubscribe?.()
  }

  return { onLoad, onUnlock, onClear, onStop }
}

const connectedOriginsPluginDefinition = {
  id: 'connectedOriginsPlugin',
  type: 'plugin',
  factory: createConnectedOriginsPlugin,
  dependencies: [
    'port',
    'connectedOrigins',
    'connectedOriginsAtom',
    'enabledWalletAccountsAtom',
    'logger',
  ],
  public: true,
}

export default connectedOriginsPluginDefinition
