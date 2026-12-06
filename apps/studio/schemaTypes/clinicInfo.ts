import {defineArrayMember, defineField, defineType} from 'sanity'
import {PinIcon} from '@sanity/icons'

// Define the schema for the clinic information document
export const clinicInfoType = defineType({
  name: 'clinicInfo',
  title: 'Clinic Info',
  type: 'document',
  icon: PinIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Clinic Name',
      type: 'string',
    }),

    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
    }),

    defineField({
      name: 'mapsUrl',
      title: 'Google Maps URL',
      type: 'url',
    }),

    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      description: 'International format, e.g. +4598920308',
      validation: (Rule) => Rule.required().regex(/^\+\d{8,15}$/),
    }),

    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.email(),
    }),

    defineField({
      name: 'acceptingPatients',
      title: 'Accepting',
      type: 'boolean',
      initialValue: true,
    }),

    defineField({
      name: 'statusOpenText',
      title: 'Status text (accepting)',
      type: 'string',
      initialValue: 'We’re welcoming new patients',
    }),

    defineField({
      name: 'statusClosedText',
      title: 'Status text (not accepting)',
      type: 'string',
      initialValue: 'We’re not accepting new patients',
    }),

    defineField({
      name: 'openingHours',
      title: 'Opening Hours',
      type: 'array',
      description: 'When the clinic is open for visits.',
      of: [defineArrayMember({type: 'dayHours'})],
      validation: (Rule) => Rule.max(7),
    }),

    defineField({
      name: 'phoneHours',
      title: 'Phone Hours',
      type: 'array',
      description: 'When the phone line is answered (may differ from clinic hours)',
      of: [defineArrayMember({type: 'dayHours'})],
      validation: (Rule) => Rule.max(7),
    }),
  ],
})
