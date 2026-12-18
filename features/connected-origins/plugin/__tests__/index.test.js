jest.doMock('@exodus/atoms/factories/observer', () => ({ __esModule: true, default: jest.fn() }))

const atoms = await import('@exodus/atoms')
const { default: createStorageMemory } = await import('@exodus/storage-memory')
const { default: connectedOriginsPluginDefinition } = await import('../index.js')

describe('connectedOriginsPlugin', () => {
  const data = [{ origin: 'exodus.com' }]

  let port
  let connectedOriginsAtom
  let enabledWalletAccountsAtom
  let connectedOrigins
  let logger
  let plugin
  let unregister
  let start

  beforeEach(() => {
    unregister = jest.fn()
    start = jest.fn()
    atoms.createAtomObserver.mockReturnValue({
      unregister,
      start,
    })

    port = { emit: jest.fn() }
    connectedOriginsAtom = atoms.createInMemoryAtom({ defaultValue: data })

    // Unlike in-memory atoms, storage atoms await their observers on set, as wallet accounts do
    enabledWalletAccountsAtom = atoms.createStorageAtomFactory({ storage: createStorageMemory() })({
      key: 'enabledWalletAccounts',
      defaultValue: {},
    })

    connectedOrigins = new (class ModuleMock {
      clear = jest.fn()
      updateConnectedAccounts = jest.fn()
    })()

    logger = { warn: jest.fn() }

    plugin = connectedOriginsPluginDefinition.factory({
      port,
      connectedOriginsAtom,
      connectedOrigins,
      enabledWalletAccountsAtom,
      logger,
    })
  })

  it('should create atom observer', () => {
    expect(atoms.createAtomObserver).toHaveBeenCalledWith({
      port,
      atom: connectedOriginsAtom,
      event: 'connectedOrigins',
    })
  })

  it('should start oberserving atom when loaded and unlocked', () => {
    plugin.onLoad({ isLocked: false })

    expect(start).toHaveBeenCalled()
  })

  it('should do nothing when loaded and locked', () => {
    plugin.onLoad({ isLocked: true })

    expect(start).not.toHaveBeenCalled()
  })

  it('should start oberserving atom when unlocked', () => {
    plugin.onUnlock()

    expect(start).toHaveBeenCalled()
  })

  it('should not fail wallet account writes when updating connected accounts fails', async () => {
    const error = new Error('public key not found')
    connectedOrigins.updateConnectedAccounts.mockRejectedValue(error)

    await plugin.onUnlock()

    await expect(
      enabledWalletAccountsAtom.set({ exodus_0: { source: 'exodus', index: 0 } })
    ).resolves.toBeUndefined()
    expect(logger.warn).toHaveBeenCalledWith(expect.any(String), error)
  })

  it('should call clear from module when cleared', () => {
    plugin.onClear()

    expect(connectedOrigins.clear).toHaveBeenCalled()
  })

  it('should unobserve atom when stopped', () => {
    plugin.onStop()

    expect(unregister).toHaveBeenCalled()
  })
})
