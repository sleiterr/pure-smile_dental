import {defineField, defineType} from 'sanity'

// Days of the week for clinic hours dropdown
const DAYS = [
  {title: 'Monday', value: 'monday'},
  {title: 'Tuesday', value: 'tuesday'},
  {title: 'Wednesday', value: 'wednesday'},
  {title: 'Thursday', value: 'thursday'},
  {title: 'Friday', value: 'friday'},
  {title: 'Saturday', value: 'saturday'},
  {title: 'Sunday', value: 'sunday'},
]

export const dayHoursMember = defineType({
  name: 'dayHours',
  title: 'Day Hours',
  type: 'object',
  fields: [
    defineField({
      name: 'day',
      title: 'Day',
      type: 'string',
      options: {list: DAYS, layout: 'dropdown'},
    }),

    defineField({
      name: 'open',
      title: 'Opens',
      type: 'string',
      description: 'e.g. 07:30. Leave empty if closed',
    }),

    defineField({
      name: 'close',
      title: 'Closes',
      type: 'string',
      description: 'e.g. 16:00. Leave empty if closed',
    }),
  ],
  preview: {
    select: {
      title: 'day',
      open: 'open',
      close: 'close',
    },
    prepare: ({title, open, close}) => ({
      title,
      subtitle: open && close ? `${open} - ${close}` : 'Closed',
    }),
  },
})
