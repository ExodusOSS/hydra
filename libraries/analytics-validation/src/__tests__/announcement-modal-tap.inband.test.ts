import { commonProps, validate } from './mainschema.js'

const properties = {
  announcement_id: 1,
  action: 'contact_us',
  ...commonProps,
}

describe('AnnouncementModalTap', () => {
  ;['contact_us', 'learn_more'].forEach((action) => {
    it(`The main schema validates "AnnouncementModalTap" event with ${action}`, () => {
      const event = { event: 'AnnouncementModalTap', properties: { ...properties, action } }
      expect(validate(event)).toEqual(event)
    })
  })

  it('The main schema rejects unexpected properties in "properties" of "AnnouncementModalTap" event', () => {
    expect(() =>
      validate({ event: 'AnnouncementModalTap', properties: { ...properties, test: true } })
    ).toThrow()
  })

  it('Should reject "AnnouncementModalTap" with an unknown action', () => {
    expect(() =>
      validate({ event: 'AnnouncementModalTap', properties: { ...properties, action: 'share' } })
    ).toThrow()
  })
})
