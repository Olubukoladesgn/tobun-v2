import { defineArrayMember, defineField, defineType } from 'sanity'

export const ACCENT_HINT =
  'Wrap words in *asterisks* to show them in purple italics, e.g. Selected *Works*. Press Enter for a new line.'

/** Image with required alt text */
export const imageField = (
  name: string,
  title: string,
  extra: { description?: string; required?: boolean; group?: string } = {}
) =>
  defineField({
    name,
    title,
    type: 'image',
    description: extra.description,
    group: extra.group,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description:
          'Describe the image for screen readers and search engines.',
        validation: (rule) => rule.required(),
      }),
    ],
    validation:
      extra.required === false ? undefined : (rule) => rule.required(),
  })

/** Rich text used in case studies: paragraphs, small headings, lists, links */
export const richTextBlock = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Small heading', value: 'h3' },
    { title: 'Smaller heading', value: 'h4' },
  ],
  lists: [
    { title: 'Bullets', value: 'bullet' },
    { title: 'Numbered', value: 'number' },
  ],
  marks: {
    decorators: [
      { title: 'Bold', value: 'strong' },
      { title: 'Italic', value: 'em' },
    ],
    annotations: [
      {
        name: 'link',
        title: 'Link',
        type: 'object',
        fields: [
          defineField({
            name: 'href',
            title: 'URL',
            type: 'url',
            validation: (rule) =>
              rule
                .required()
                .uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
          }),
        ],
      },
    ],
  },
})

export const sectionHeading = defineType({
  name: 'sectionHeading',
  title: 'Section heading',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Small line above', type: 'string' }),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'text',
      rows: 2,
      description: ACCENT_HINT,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 3 }),
  ],
})

export const linkItem = defineType({
  name: 'linkItem',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) =>
        rule.required().uri({ scheme: ['http', 'https', 'mailto'] }),
    }),
  ],
})

export const step = defineType({
  name: 'step',
  title: 'Step',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
  ],
})
