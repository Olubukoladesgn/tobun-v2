import {
  BlockContentIcon,
  CaseIcon,
  CommentIcon,
  ImageIcon,
  OlistIcon,
  SplitHorizontalIcon,
  ThListIcon,
  CheckmarkCircleIcon,
} from '@sanity/icons'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { imageField, richTextBlock } from './shared'

/* ---------- case-study building blocks ---------- */

export const caseHeading = defineType({
  name: 'caseHeading',
  title: 'Heading',
  type: 'object',
  icon: BlockContentIcon,
  description: 'Big two-line heading, e.g. "Project" / "Overview".',
  fields: [
    defineField({ name: 'title', title: 'First line', type: 'string' }),
    defineField({
      name: 'accent',
      title: 'Purple italic line',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', accent: 'accent' },
    prepare: ({ title, accent }) => ({
      title: [title, accent].filter(Boolean).join(' '),
      subtitle: 'Heading',
    }),
  },
})

export const caseImage = defineType({
  name: 'caseImage',
  title: 'Image',
  type: 'object',
  icon: ImageIcon,
  fields: [
    imageField('image', 'Image'),
    defineField({
      name: 'size',
      type: 'string',
      initialValue: 'full',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: 'Logo', value: 'logo' },
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
          { title: 'Extra large', value: 'xl' },
          { title: 'Full width', value: 'full' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'align',
      type: 'string',
      initialValue: 'left',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Centre', value: 'center' },
        ],
      },
    }),
    defineField({
      name: 'rounded',
      title: 'Rounded corners',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'caption', type: 'string' }),
  ],
  preview: {
    select: { media: 'image', alt: 'image.alt', size: 'size' },
    prepare: ({ media, alt, size }) => ({
      media,
      title: alt || 'Image',
      subtitle: `Image · ${size}`,
    }),
  },
})

export const processSteps = defineType({
  name: 'processSteps',
  title: 'Numbered steps',
  type: 'object',
  icon: OlistIcon,
  description: 'Dark numbered cards, three per row.',
  fields: [
    defineField({
      name: 'steps',
      type: 'array',
      of: [defineArrayMember({ type: 'step' })],
    }),
  ],
  preview: {
    select: { steps: 'steps' },
    prepare: ({ steps }) => ({
      title: `${steps?.length ?? 0} numbered steps`,
      subtitle: 'Numbered steps',
    }),
  },
})

export const imageText = defineType({
  name: 'imageText',
  title: 'Image beside text',
  type: 'object',
  icon: SplitHorizontalIcon,
  fields: [
    imageField('image', 'Image'),
    defineField({
      name: 'imageSide',
      title: 'Image side',
      type: 'string',
      initialValue: 'left',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
      },
    }),
    defineField({
      name: 'content',
      title: 'Text',
      type: 'array',
      of: [richTextBlock, defineArrayMember({ type: 'caseHeading' })],
    }),
  ],
  preview: {
    select: { media: 'image', alt: 'image.alt' },
    prepare: ({ media, alt }) => ({
      media,
      title: alt || 'Image beside text',
      subtitle: 'Image beside text',
    }),
  },
})

export const dataTable = defineType({
  name: 'dataTable',
  title: 'Table',
  type: 'object',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'headers',
      title: 'Column headings',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'rows',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tableRow',
          fields: [
            defineField({
              name: 'cells',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
            }),
          ],
          preview: {
            select: { cells: 'cells' },
            prepare: ({ cells }) => ({ title: (cells ?? []).join(' · ') }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { headers: 'headers' },
    prepare: ({ headers }) => ({
      title: (headers ?? []).join(' · ') || 'Table',
      subtitle: 'Table',
    }),
  },
})

export const thankYou = defineType({
  name: 'thankYou',
  title: '"Thank you" note',
  type: 'object',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'content',
      title: 'Text under "Thank you"',
      type: 'array',
      of: [richTextBlock],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Thank you', subtitle: 'Closing note' }),
  },
})

/* ---------- documents ---------- */

export const project = defineType({
  name: 'project',
  title: 'Case study',
  type: 'document',
  icon: CaseIcon,
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'page', title: 'Page' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Project name',
      description: 'Page title, and used in Previous / Next links.',
      type: 'string',
      group: ['card', 'page'],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description: 'The page lives at /work/<this>.',
      type: 'slug',
      group: 'card',
      options: { source: 'name' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      description: 'Lower numbers show first.',
      type: 'number',
      group: 'card',
      initialValue: 10,
    }),
    defineField({
      name: 'linkTo',
      title: 'Card links to another page instead',
      description: 'Leave empty for a normal case study.',
      type: 'string',
      group: 'card',
      options: { list: [{ title: 'Artistry page', value: '/artistry' }] },
    }),
    defineField({
      name: 'card',
      title: 'Card on Home and Work',
      type: 'object',
      group: 'card',
      options: { collapsible: false },
      fields: [
        defineField({
          name: 'category',
          title: 'Category (small purple line)',
          type: 'string',
        }),
        defineField({
          name: 'title',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({ name: 'description', type: 'text', rows: 3 }),
        imageField('image', 'Card image'),
        defineField({
          name: 'frameColor',
          title: 'Background colour behind the image',
          description: 'Hex colour, e.g. #675d59',
          type: 'string',
          validation: (rule) =>
            rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
              name: 'hex colour',
            }),
        }),
      ],
    }),
    defineField({ name: 'tagline', type: 'string', group: 'page' }),
    defineField({
      name: 'tags',
      type: 'array',
      group: 'page',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'body',
      title: 'Page content',
      description: 'Add text, headings, images, steps and tables in any order.',
      type: 'array',
      group: 'page',
      of: [
        richTextBlock,
        defineArrayMember({ type: 'caseHeading' }),
        defineArrayMember({ type: 'caseImage' }),
        defineArrayMember({ type: 'imageText' }),
        defineArrayMember({ type: 'processSteps' }),
        defineArrayMember({ type: 'dataTable' }),
        defineArrayMember({ type: 'thankYou' }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'order',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'card.category', media: 'card.image' },
  },
})

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({
      name: 'source',
      title: 'Where the review came from',
      type: 'string',
      initialValue: 'other',
      options: {
        list: [
          { title: 'Gmail', value: 'gmail' },
          { title: 'LinkedIn', value: 'linkedin' },
          { title: 'Instagram', value: 'instagram' },
          { title: 'Other', value: 'other' },
        ],
      },
    }),
    defineField({
      name: 'href',
      title: 'Link for the source badge (optional)',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https', 'mailto'] }),
    }),
    defineField({ name: 'order', type: 'number', initialValue: 10 }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'order',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'name', subtitle: 'role' } },
})

export const certificate = defineType({
  name: 'certificate',
  title: 'Certificate',
  type: 'document',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    imageField('image', 'Certificate image'),
    defineField({ name: 'description', type: 'text', rows: 4 }),
    defineField({
      name: 'verifyUrl',
      title: '"Verify Here" link',
      description: 'The link is hidden on the site until this is filled in.',
      type: 'url',
    }),
    defineField({ name: 'order', type: 'number', initialValue: 10 }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'order',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'title', media: 'image' } },
})
