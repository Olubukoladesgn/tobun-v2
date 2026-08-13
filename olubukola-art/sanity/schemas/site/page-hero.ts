import {ImageIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

// One entry per page, e.g. "Home", "About" — each holds the hero image shown
// at the top of that page. Previously these images were static files in the
// app's /public/images folder (referenced directly in code); this schema
// lets Olubukola swap them from the Studio at any time without a deploy.
export default defineType({
  name: 'page_hero',
  title: 'Page Hero',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'page',
      title: 'Page',
      description: 'Which page this hero image belongs to.',
      type: 'string',
      options: {
        list: [
          {title: 'Home', value: 'home'},
          {title: 'About', value: 'about'},
          {title: 'Services', value: 'services'},
          {title: 'Gallery', value: 'gallery'},
          {title: 'Blog', value: 'blog'},
          {title: 'Events', value: 'events'},
          {title: 'FAQs', value: 'faqs'},
        ],
        layout: 'dropdown',
      },
      validation: (rule) =>
        rule.required().custom(async (value, context) => {
          if (!value) return true

          const client = context.getClient({apiVersion: '2026-01-01'})
          const id = context.document?._id?.replace(/^drafts\./, '')

          // A document exists as two separate dataset entries while it has
          // an unpublished draft — "drafts.<id>" and "<id>" — so both forms
          // of the CURRENT document's id must be excluded here. Excluding
          // only the bare id (as this used to) left the in-progress draft
          // matching itself, which made every new Page Hero doc fail this
          // check immediately, even for a page with no existing hero.
          const existing = await client.fetch(
            `count(*[_type == "page_hero" && page == $value && !(_id in [$id, "drafts." + $id])])`,
            {value, id},
          )

          return existing === 0 || 'A hero image for this page already exists.'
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
  ],
  preview: {
    select: {
      page: 'page',
      media: 'image',
    },
    prepare({page, media}) {
      return {
        title: page ? `${page[0].toUpperCase()}${page.slice(1)} Hero` : 'Page Hero',
        media,
      }
    },
  },
})
