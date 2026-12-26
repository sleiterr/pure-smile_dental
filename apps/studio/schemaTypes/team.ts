import {defineArrayMember, defineField, defineType} from 'sanity'

export const team = defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  groups: [
    {name: 'card', title: 'Card (Home)', default: true},
    {name: 'page', title: 'Team Page'},
  ],

  // Define the fields for the team card document
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      group: 'card',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'slug',
      type: 'slug',
      group: 'card',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'role',
      type: 'string',
      group: 'card',
      description: 'e.g. "Dental Assistant"',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'image',
      type: 'image',
      group: 'card',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
        }),
      ],
    }),

    defineField({
      name: 'order',
      type: 'number',
      group: 'card',
      description: 'Lower number = shown earlier in the list',
    }),

    // --- Team page (/team/[slug]) ---

    defineField({
      name: 'intro',
      type: 'text',
      rows: 2,
      group: 'page',
      description: 'Short highlighted paragraph',
    }),

    defineField({
      name: 'bio',
      type: 'text',
      rows: 5,
      group: 'page',
      description: 'Longer description',
    }),

    defineField({
      name: 'pageImage',
      title: 'Page Image',
      type: 'image',
      group: 'page',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
        }),
      ],
    }),

    defineField({
      name: 'focusAreas',
      title: 'Focus Areas',
      type: 'array',
      group: 'page',
      of: [
        defineArrayMember({
          type: 'string',
        }),
      ],
      description: 'e.g. "Routine check-ups", "Treatment planning", "Preventive care"',
      validation: (r) => r.max(6),
    }),
  ],
  orderings: [{title: 'Manual order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'role', media: 'image'}},
})
