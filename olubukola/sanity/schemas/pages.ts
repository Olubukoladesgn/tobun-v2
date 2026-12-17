import {
  CogIcon,
  DocumentIcon,
  HomeIcon,
  ImagesIcon,
  StarIcon,
} from '@sanity/icons'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { ACCENT_HINT, imageField } from './shared'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Browser tab title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search engine description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'navTitle',
      title: 'Text next to the logo',
      type: 'string',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact email',
      description: 'Shown as the "Prefer email?" fallback in the contact form.',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({ name: 'linkedinUrl', title: 'LinkedIn URL', type: 'url' }),
    defineField({ name: 'footerText', title: 'Footer text', type: 'string' }),
    defineField({
      name: 'cta',
      title: '"Let’s build something" section',
      description: 'The call to action shown at the bottom of every page.',
      type: 'object',
      fields: [
        defineField({ name: 'badge', title: 'Green badge', type: 'string' }),
        defineField({
          name: 'title',
          type: 'text',
          rows: 2,
          description: ACCENT_HINT,
        }),
        defineField({ name: 'body', type: 'text', rows: 3 }),
        defineField({ name: 'note', title: 'Small note', type: 'string' }),
        defineField({
          name: 'primaryLabel',
          title: 'Main button',
          type: 'string',
        }),
        defineField({
          name: 'secondaryLabel',
          title: 'LinkedIn button',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'sections', title: 'Sections' },
    { name: 'about', title: 'About' },
  ],
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      group: 'hero',
      options: { collapsible: false },
      fields: [
        defineField({ name: 'location', type: 'string' }),
        defineField({
          name: 'title',
          type: 'text',
          rows: 2,
          description: ACCENT_HINT,
          validation: (rule) => rule.required(),
        }),
        defineField({ name: 'intro', type: 'text', rows: 4 }),
        defineField({
          name: 'primaryLabel',
          title: 'Main button (goes to Work)',
          type: 'string',
        }),
        defineField({
          name: 'secondaryLabel',
          title: 'Second button (goes to About)',
          type: 'string',
        }),
        defineField({
          name: 'status',
          title: 'Green status line',
          type: 'string',
        }),
        imageField('portrait', 'Portrait', {
          description: 'Works best as a cut-out photo on a plain background.',
        }),
        defineField({
          name: 'captionLeft',
          title: 'Caption under portrait (left)',
          type: 'string',
        }),
        defineField({
          name: 'captionRight',
          title: 'Caption under portrait (right)',
          type: 'string',
        }),
        defineField({
          name: 'researchCard',
          title: 'Floating card: research result',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'label', type: 'string' }),
            defineField({ name: 'title', type: 'string' }),
            defineField({
              name: 'value',
              title: 'Highlighted value',
              type: 'string',
            }),
            defineField({ name: 'note', type: 'string' }),
          ],
        }),
        defineField({
          name: 'ratingCard',
          title: 'Floating card: client rating',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'label', type: 'string' }),
            defineField({
              name: 'rating',
              type: 'number',
              validation: (rule) => rule.min(0).max(5).precision(1),
            }),
            defineField({ name: 'note', type: 'string' }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'skills',
      title: 'Scrolling skills strip',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'works',
      title: 'Selected Works heading',
      description:
        'Also used on the Work page. The project cards come from Case studies.',
      type: 'sectionHeading',
      group: 'sections',
    }),
    defineField({
      name: 'practice',
      title: 'Creative Practice section',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'heading', type: 'sectionHeading' }),
        defineField({
          name: 'items',
          title: 'Cards',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'practiceItem',
              fields: [
                defineField({ name: 'label', type: 'string' }),
                defineField({ name: 'title', type: 'string' }),
                defineField({ name: 'description', type: 'text', rows: 3 }),
              ],
              preview: { select: { title: 'title', subtitle: 'label' } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'about',
      title: 'About section',
      type: 'object',
      group: 'about',
      fields: [
        defineField({ name: 'heading', type: 'sectionHeading' }),
        defineField({
          name: 'card',
          title: 'Socials card',
          type: 'object',
          fields: [
            imageField('image', 'Image'),
            defineField({ name: 'label', type: 'string' }),
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'body', type: 'text', rows: 3 }),
            defineField({
              name: 'links',
              type: 'array',
              of: [defineArrayMember({ type: 'linkItem' })],
            }),
          ],
        }),
        defineField({
          name: 'paragraphs',
          title: 'About text',
          type: 'array',
          of: [defineArrayMember({ type: 'text', rows: 4 })],
        }),
        defineField({
          name: 'buttonLabel',
          title: 'Button label',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'flows',
      title: 'Flows (work stages)',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'eyebrow', type: 'string' }),
        defineField({
          name: 'title',
          type: 'string',
          description: ACCENT_HINT,
        }),
        defineField({
          name: 'steps',
          type: 'array',
          of: [defineArrayMember({ type: 'step' })],
        }),
      ],
    }),
    defineField({
      name: 'testimonialsHeading',
      title: 'Testimonials heading',
      description: 'The testimonials themselves are under Testimonials.',
      type: 'sectionHeading',
      group: 'sections',
    }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
})

export const workPage = defineType({
  name: 'workPage',
  title: 'Work page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', type: 'text', rows: 3 }),
    defineField({
      name: 'primaryLabel',
      title: 'Main button (opens the contact form)',
      type: 'string',
    }),
    defineField({
      name: 'secondaryLabel',
      title: 'Second button (goes to About)',
      type: 'string',
    }),
  ],
  preview: { prepare: () => ({ title: 'Work page' }) },
})

export const certificatesPage = defineType({
  name: 'certificatesPage',
  title: 'Certificates page',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', type: 'text', rows: 5 }),
    imageField('badge', 'Badge under the intro', { required: false }),
  ],
  preview: { prepare: () => ({ title: 'Certificates page' }) },
})

export const artistryPage = defineType({
  name: 'artistryPage',
  title: 'Artistry page',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'introTitle',
      title: 'Intro (bold first line)',
      type: 'string',
    }),
    defineField({
      name: 'intro',
      title: 'Intro paragraphs',
      type: 'array',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
    }),
    imageField('sideImage', 'Image beside the intro', { required: false }),
    defineField({
      name: 'artworks',
      title: 'Artworks grid',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      options: { layout: 'grid' },
    }),
    imageField('collage', 'Large collage', { required: false }),
    defineField({
      name: 'closingTitle',
      title: 'Closing line',
      type: 'string',
    }),
    defineField({ name: 'linkLabel', title: 'Link text', type: 'string' }),
    defineField({ name: 'linkUrl', title: 'Link URL', type: 'url' }),
    defineField({
      name: 'linkSuffix',
      title: 'Text after the link',
      type: 'string',
    }),
  ],
  preview: { prepare: () => ({ title: 'Artistry page' }) },
})
