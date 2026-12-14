import {defineArrayMember, defineField, defineType} from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    {name: 'card', title: 'Card (Home)', default: true},
    {name: 'page', title: 'Service Page'},
  ],

  // Define the fields for the service document here
  fields: [
    defineField({
      name: 'title',
      title: 'Card Title',
      type: 'string',
      group: 'card',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'slug',
      type: 'slug',
      group: 'card',
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'excerpt',
      title: 'Card description',
      type: 'text',
      rows: 3,
      group: 'card',
      validation: (r) => r.required().max(160),
    }),

    defineField({
      name: 'cardImage',
      type: 'image',
      group: 'card',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'order',
      type: 'number',
      group: 'card',
      description: 'Lower number = shown earlier in the list',
    }),

    // Service page (/services/[slug])
    defineField({
      name: 'heroTitle',
      title: 'Hero title',
      type: 'string',
      group: 'page',
    }),

    defineField({
      name: 'heroDescription',
      type: 'text',
      rows: 3,
      group: 'page',
    }),

    defineField({
      name: 'heroImage',
      type: 'image',
      group: 'page',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
    }),

    // 02 About
    defineField({
      name: 'aboutHeading',
      type: 'string',
      group: 'page',
    }),

    defineField({
      name: 'aboutText',
      type: 'text',
      rows: 5,
      group: 'page',
    }),
    // 03 Benefits
    defineField({
      name: 'benefitsHeading',
      type: 'string',
      group: 'page',
    }),

    defineField({
      name: 'benefits',
      type: 'array',
      group: 'page',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'benefit',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              validation: (r) => r.required(),
            }),

            defineField({
              name: 'description',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'image',
              type: 'image',
              options: {hotspot: true},
              fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
            }),
          ],
          preview: {select: {title: 'title', media: 'image'}},
        }),
      ],
    }),

    // 04 What to expect
    defineField({
      name: 'expectHeading',
      type: 'string',
      group: 'page',
    }),

    defineField({
      name: 'expectText',
      type: 'text',
      rows: 5,
      group: 'page',
    }),
  ],
  //   Define the orderings and preview for the service schema
  orderings: [{title: 'Manual order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', subtitle: 'slug.current', media: 'cardImage'},
  },
})
