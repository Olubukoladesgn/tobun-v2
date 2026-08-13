import {EnvelopeIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Powers the footer's "Contact us" block (email, phone, WhatsApp, locations,
// YouTube/TikTok links) — previously these were hardcoded in
// `src/utils/enums.ts` (SOCIAL_MEDIA). Keep exactly one of these enabled at a
// time; the site reads whichever one has `enabled: true`.
export default defineType({
  name: 'contact_info',
  title: 'Contact Info',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      description: 'Shown in the footer with a tel: link, e.g. +2349061678333',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp Number',
      description:
        'Include the country code, digits only (no spaces, +, or dashes), e.g. 2348158148813',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(/^\d+$/, {name: 'digits only', invert: false})
          .error('Digits only, no spaces or symbols (include the country code).'),
    }),
    defineField({
      name: 'locations',
      title: 'Locations',
      description: 'City names shown in the footer, e.g. Lagos, Abuja, Portharcourt.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'youtube',
      title: 'YouTube URL',
      type: 'url',
    }),
    defineField({
      name: 'tiktok',
      title: 'TikTok URL',
      type: 'url',
    }),
    defineField({
      name: 'enabled',
      title: 'Enabled',
      description: 'Only one Contact Info document should be enabled at a time.',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      email: 'email',
      phone: 'phone',
      enabled: 'enabled',
    },
    prepare({email, phone, enabled}) {
      return {
        title: 'Contact Info',
        subtitle: [email, phone, enabled === false ? 'Disabled' : undefined]
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
