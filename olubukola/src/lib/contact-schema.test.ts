import { describe, expect, it } from 'vitest'
import { contactSchema } from './contact-schema'

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'I need a landing page for my startup.',
  services: ['Website'],
  startedAt: Date.now(),
}

describe('contactSchema', () => {
  it('accepts a complete message', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
  })

  it('defaults services to an empty list', () => {
    const { services: _omit, ...rest } = valid
    const parsed = contactSchema.parse(rest)
    expect(parsed.services).toEqual([])
  })

  it('trims whitespace', () => {
    const parsed = contactSchema.parse({ ...valid, name: '  Ada  ' })
    expect(parsed.name).toBe('Ada')
  })

  it.each([
    ['name', { name: 'A' }],
    ['email', { email: 'not-an-email' }],
    ['message', { message: 'too short' }],
    ['message', { message: 'x'.repeat(5001) }],
  ])('rejects an invalid %s', (field, override) => {
    const result = contactSchema.safeParse({ ...valid, ...override })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].path[0]).toBe(field)
    }
  })

  it('rejects services that are not on the list', () => {
    const result = contactSchema.safeParse({
      ...valid,
      services: ['Crypto mining'],
    })
    expect(result.success).toBe(false)
  })
})
