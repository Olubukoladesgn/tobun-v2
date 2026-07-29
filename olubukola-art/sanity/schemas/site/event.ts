import {CalendarIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'event',
  title: 'Event (Flyer)',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Used only to avoid duplicates (keep unique).',
      options: {source: 'title', maxLength: 96},
      validation: (rule) =>
        rule.required().custom(async (value, context) => {
          const slug = (value as any)?.current
          if (!slug) return true

          const client = context.getClient({apiVersion: '2026-01-01'})
          const id = context.document?._id?.replace(/^drafts\./, '')

          const existing = await client.fetch(
            `count(*[_type == "event" && slug.current == $slug && _id != $id])`,
            {slug, id},
          )

          return existing === 0 || 'Slug already exists.'
        }),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (rule) =>
            rule.required().warning('Alt text is important for accessibility/SEO'),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Short blurb shown on the event card.',
    }),
    defineField({
      name: 'event_date',
      title: 'Date of event',
      type: 'datetime',
      description:
        'When the event actually takes/took place. Used to sort and to filter upcoming vs. past events.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'published_at',
      title: 'Published date',
      type: 'datetime',
      description:
        'Controls the date this post is sorted/shown by. Leave blank to use the creation date, or set a date in the past to backdate it.',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g. "The Grand Hall, Lagos" or "Online via Zoom".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'is_paid',
      title: 'Paid event?',
      type: 'boolean',
      description: 'Toggle on if attendees need to pay to attend. Leave off for free events.',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'event_date',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'Untitled event',
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString() : undefined,
        media,
      }
    },
  },
})
