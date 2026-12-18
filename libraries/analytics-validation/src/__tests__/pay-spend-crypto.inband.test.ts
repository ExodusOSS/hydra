import { commonProps, validate } from './mainschema.js'

type SpendCryptoEvent = {
  event: string
  properties: Record<string, unknown>
  invalid?: [property: string, value: unknown][]
  nullable?: string[]
}

const assets = ['cbBTC', 'cbETH', 'cbXRP']

const events: SpendCryptoEvent[] = [
  { event: 'PaySpendCryptoDeposit', properties: { amount: 0.001, amount_usd: 100 } },
  { event: 'PaySpendCryptoDelegate', properties: {} },
  {
    event: 'PaySpendCryptoBannerView',
    properties: { surface: 'wallet_carousel', variant: 'get_started' },
    invalid: [
      ['surface', 'pay_home'],
      ['variant', 'withdraw'],
    ],
  },
  {
    event: 'PaySpendCryptoBannerTap',
    properties: { surface: 'asset_detail', variant: 'activate' },
    invalid: [
      ['surface', 'pay_home'],
      ['variant', 'withdraw'],
    ],
  },
  {
    event: 'PaySpendCryptoBannerDismiss',
    properties: { surface: 'wallet_carousel' },
    invalid: [['surface', 'pay_home']],
  },
  {
    event: 'PaySpendCryptoIntroView',
    properties: { entry_point: 'wallet_banner', card_status: 'no_account' },
    invalid: [
      ['entry_point', 'pay_home_card'],
      ['card_status', 'frozen'],
    ],
    nullable: ['entry_point'],
  },
  {
    event: 'PaySpendCryptoIntroTap',
    properties: {
      entry_point: 'asset_detail_banner',
      card_status: 'not_activated',
      destination: 'card_activation',
    },
    invalid: [
      ['entry_point', 'pay_home_card'],
      ['card_status', 'frozen'],
      ['destination', 'deposit'],
    ],
    nullable: ['entry_point'],
  },
  {
    event: 'PaySpendCryptoAmountView',
    properties: { activation_required: true },
    invalid: [['activation_required', 'yes']],
  },
  {
    event: 'PaySpendCryptoReviewView',
    properties: { activation_required: false, amount_usd: 100 },
    invalid: [
      ['activation_required', 'yes'],
      ['amount_usd', -1],
      ['amount_usd', '100'],
    ],
    nullable: ['amount_usd'],
  },
  { event: 'PaySpendCryptoActivationView', properties: {} },
]

for (const { event, properties: eventProperties, invalid = [], nullable = [] } of events) {
  describe(event, () => {
    const properties = { ...commonProps, asset: 'cbBTC', ...eventProperties }

    it.each(assets)('accepts %s', (asset) => {
      const payload = { event, properties: { ...properties, asset } }
      expect(validate(payload)).toEqual(payload)
    })

    it('rejects unsupported assets', () => {
      expect(() => validate({ event, properties: { ...properties, asset: 'USDC' } })).toThrow()
    })

    // Without event-specific properties the payload falls through to the empty-event schema
    if (Object.keys(eventProperties).length > 0) {
      it('requires the asset', () => {
        const { asset: _asset, ...rest } = properties
        expect(() => validate({ event, properties: rest })).toThrow()
      })
    }

    for (const property of nullable) {
      it(`accepts a null ${property}`, () => {
        const payload = { event, properties: { ...properties, [property]: null } }
        expect(validate(payload)).toEqual(payload)
      })
    }

    for (const [property, value] of invalid) {
      it(`rejects ${property} ${JSON.stringify(value)}`, () => {
        expect(eventProperties).toHaveProperty(property)
        expect(() =>
          validate({ event, properties: { ...properties, [property]: value } })
        ).toThrow()
      })
    }

    it('rejects unexpected data', () => {
      expect(() => validate({ event, properties: { ...properties, address: 'private' } })).toThrow()
    })
  })
}

describe('PaySpendCryptoDeposit amounts', () => {
  const payload = {
    event: 'PaySpendCryptoDeposit',
    properties: { ...commonProps, asset: 'cbETH', amount: 0.025, amount_usd: 60 },
  }

  it.each(['amount', 'amount_usd'])('requires %s', (property) => {
    const properties: Record<string, unknown> = { ...payload.properties }
    delete properties[property]
    expect(() => validate({ ...payload, properties })).toThrow()
  })

  it.each(['amount', 'amount_usd'])('rejects invalid %s', (property) => {
    for (const value of ['100', -1, null]) {
      expect(() =>
        validate({ ...payload, properties: { ...payload.properties, [property]: value } })
      ).toThrow()
    }
  })
})
