import { commonProps, validate } from './mainschema.js'

const event = {
  event: 'AnnouncementModalView',
  properties: {
    announcement_id: 1,
    ...commonProps,
  },
}

describe('AnnouncementModalView', () => {
  it('The main schema validates "AnnouncementModalView" event', () => {
    expect(validate(event)).toEqual(event)
  })

  it('The main schema rejects unexpected properties in "properties" of "AnnouncementModalView" event', () => {
    expect(() =>
      validate({ event: event.event, properties: { ...event.properties, test: true } })
    ).toThrow()
  })
})
