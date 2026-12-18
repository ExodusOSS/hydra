import { commonProps, validate } from './mainschema.js'

const event = {
  event: 'AnnouncementModalDismiss',
  properties: {
    announcement_id: 1,
    ...commonProps,
  },
}

describe('AnnouncementModalDismiss', () => {
  it('The main schema validates "AnnouncementModalDismiss" event', () => {
    expect(validate(event)).toEqual(event)
  })

  it('The main schema rejects unexpected properties in "properties" of "AnnouncementModalDismiss" event', () => {
    expect(() =>
      validate({ event: event.event, properties: { ...event.properties, test: true } })
    ).toThrow()
  })
})
