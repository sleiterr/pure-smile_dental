import {defineArrayMember, defineField, defineType, validation} from 'sanity'
import {HomeIcon} from '@sanity/icons'

const sectionGrups = [
  ['hero', 'Hero'],
  ['featured', 'Featured Menu'],
  ['promo', 'Promo'],
  ['seo', 'SEO'],
]

const groups = sectionGrups.map(([name, title]) => ({name, title}))

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups,
  fields: [
    //! Hero section
    defineField({
      name: 'heroEyebrow',
      title: 'Hero Eyebrow',
      type: 'string',
      group: 'hero',
    }),

    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      group: 'hero',
      description: 'Main part, e.g. "Modern Dental Care for a Healthier,"',
    }),

    defineField({
      name: 'heroTitleAccent',
      title: 'Hero Title Accent',
      type: 'string',
      group: 'hero',
      description: 'Highlighted part, e.g. "Brighter"',
    }),

    defineField({
      name: 'heroTitleEnd',
      title: 'Hero Title End',
      type: 'string',
      group: 'hero',
      description: 'Main part, e.g. "Smile"',
    }),

    defineField({
      name: 'heroText',
      title: 'Hero Text',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),

    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      group: 'hero',
      options: {hotspot: true},
    }),

    //? Button 1: Primary button text
    defineField({
      name: 'heroPrimaryButton',
      title: 'Primary Button Text',
      type: 'string',
      group: 'hero',
    }),

    //? Button 2: call
    defineField({
      name: 'heroCallButton',
      title: 'Call Button Text',
      type: 'string',
      group: 'hero',
    }),

    defineField({
      name: 'heroPhone',
      title: 'Hero Phone',
      type: 'string',
      group: 'hero',
      description: 'International format, e.g. +4598920308',
      validation: (Rule) =>
        Rule.required()
          .regex(/^\+\d{8,15}$/, {name: 'phone'})
          .error('Use format +4598920308'),
    }),
  ],
})
