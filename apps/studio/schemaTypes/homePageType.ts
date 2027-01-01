import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons'

const sectionGrups = [
  ['hero', 'Hero'],
  ['about', 'About'],
  ['service', 'Service'],
  ['emergency', 'Emergency Banner'],
  ['whyChooseUs', 'Why Choose Us'],
  ['team', 'Team'],
  ['dentalCareOptions', 'Dental Care Options'],
  ['dentalAnxiety', 'Dental Anxiety Banner'],
  ['feedbacks', 'Feedbacks'],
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

    //? Rating
    defineField({
      name: 'heroStatus',
      title: 'Hero Stats',
      type: 'array',
      group: 'hero',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'stats',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  {title: 'Star', value: 'star'},
                  {title: 'Users', value: 'users'},
                  {title: 'Trophy', value: 'trophy'},
                  {title: 'Healthy Tooth', value: 'healthyTooth'},
                ],
              },
            }),

            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
              description: 'e.g. "4.9/5", "15+", "10k+"',
            }),

            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'e.g. "Patient Rating"',
            }),
          ],
          preview: {
            select: {title: 'value', subtitle: 'label'},
          },
        }),
      ],
      validation: (Rule) => Rule.max(4),
    }),

    //! About Section
    defineField({
      name: 'aboutImage',
      title: 'About Image',
      type: 'image',
      group: 'about',
      options: {hotspot: true},
    }),

    defineField({
      name: 'aboutEyebrow',
      title: 'About Eyebrow',
      type: 'string',
      group: 'about',
    }),

    defineField({
      name: 'aboutTitle',
      title: 'About Title',
      type: 'string',
      group: 'about',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'aboutText',
      title: 'About Text',
      type: 'text',
      rows: 6,
      group: 'about',
      description: 'Separate paragraphs with an empty line.',
    }),

    defineField({
      name: 'aboutListTitle',
      title: 'About List Title',
      type: 'string',
      group: 'about',
      description: 'e.g. "What You Can Expect from Us"',
    }),

    defineField({
      name: 'aboutFeatures',
      title: 'About Features',
      type: 'array',
      group: 'about',
      of: [
        defineArrayMember({
          type: 'string',
        }),
      ],
      validation: (Rule) => Rule.max(8),
    }),

    //! Services Section
    defineField({
      name: 'servicesSection',
      title: 'Services Section',
      type: 'object',
      group: 'service',
      fields: [
        defineField({
          name: 'servicesEyebrow',
          title: 'Services Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          description: 'Main part, e.g. "Dental Care For Every Stage of',
        }),

        defineField({
          name: 'headingAccent',
          title: 'Heading Accent',
          type: 'string',
          description: 'Highlighted part, e.g. "Your Smile"',
        }),

        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
        }),
      ],
    }),

    //! Emergency Banner
    defineField({
      name: 'emergencyBanner',
      title: 'Emergency Banner',
      type: 'object',
      group: 'emergency',
      fields: [
        defineField({
          name: 'eyebrow',
          type: 'string',
          description: 'e.g. "URGENT DENTAL CARE"',
        }),

        defineField({
          name: 'title',
          type: 'string',
          description: 'e.g. "Need Emergency Dental Care?"',
        }),

        defineField({
          name: 'text',
          type: 'text',
          rows: 2,
        }),

        defineField({
          name: 'callLabel',
          type: 'string',
          description: 'e.g "Call us"',
        }),
        defineField({
          name: 'linkLabel',
          type: 'string',
          description: 'e.g. "Learn More"',
        }),

        defineField({
          name: 'linkUrl',
          type: 'string',
          description: 'Internal path, e.g. /emergency',
        }),
      ],
    }),

    //! Why Choose Us Section
    defineField({
      name: 'whyChooseUs',
      title: 'Why Choose Us',
      type: 'object',
      group: 'whyChooseUs',
      fields: [
        defineField({
          name: 'eyebrow',
          type: 'string',
          description: 'e.g. "Why Patients Choose Us""',
        }),
        defineField({
          name: 'heading',
          type: 'string',
          description: 'e.g. "Modern Care. Experienced Professionals. A Comfortable Experience."',
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'image',
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              type: 'string',
              description: 'Alt text',
            }),
          ],
        }),
        defineField({
          name: 'features',
          type: 'array',
          of: [
            defineField({
              type: 'object',
              name: 'featuree',
              // fields for each feature in the array
              fields: [
                defineField({
                  name: 'icon',
                  title: 'Icon',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Patient', value: 'patient'},
                      {title: 'Dental Care', value: 'dentalCare'},
                      {title: 'Patient Care', value: 'patientCare'},
                      {title: 'Protection', value: 'protection'},
                    ],
                  },
                }),
                defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
                defineField({name: 'description', type: 'text', rows: 2}),
              ],
              // preview use for the feature in the array
              preview: {select: {title: 'title', subtitle: 'description'}},
            }),
          ],
        }),
      ],
      // validation for the entire Why Choose Us section
      validation: (r) => r.required(),
    }),

    //! Team Section
    defineField({
      name: 'team',
      title: 'Team Section',
      type: 'object',
      group: 'team',
      fields: [
        defineField({
          name: 'teamEyebrow',
          title: 'Team Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          description: 'Main part, e.g. "Expert Dental Care,"',
        }),

        defineField({
          name: 'headingAccent',
          title: 'Heading Accent',
          type: 'string',
          description: 'Highlighted part, e.g. "Delivered with a Personal Touch"',
        }),

        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
        }),

        defineField({
          name: 'memberEyebrow',
          title: 'Team Member Page Eyebrow',
          type: 'string',
          description: 'Shown on /team/[slug], e.g. "Meet Our Team"',
        }),
      ],
    }),

    //! Dental Care Options Section
    defineField({
      name: 'dentalCareOptions',
      title: 'Dental Care Options',
      type: 'object',
      group: 'dentalCareOptions',
      fields: [
        defineField({
          name: 'optionsEyebrow',
          title: 'Options Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          description: 'Main part, e.g. "Flexible Options for"',
        }),

        defineField({
          name: 'headingAccent',
          title: 'Heading Accent',
          type: 'string',
          description: 'Highlighted part, e.g. "Your Dental Care"',
        }),

        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
        }),

        defineField({
          name: 'cards',
          type: 'array',
          validation: (r) => r.max(3),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'optionCard',
              fields: [
                defineField({
                  name: 'title',
                  type: 'string',
                }),
                defineField({
                  name: 'text',
                  type: 'text',
                  rows: 3,
                }),
                defineField({
                  name: 'link',
                  type: 'object',
                  options: {
                    collapsible: true,
                    collapsed: true,
                  },
                  fields: [
                    defineField({
                      name: 'label',
                      type: 'string',
                    }),
                    defineField({
                      name: 'url',
                      type: 'url',
                    }),
                  ],
                }),
                defineField({
                  name: 'listTitle',
                  type: 'string',
                }),

                defineField({
                  name: 'items',
                  type: 'array',
                  of: [{type: 'string'}],
                }),
              ],
              preview: {select: {title: 'title'}},
            }),
          ],
        }),
      ],
    }),

    //! Dental Anxiety Banner
    defineField({
      name: 'dentalAnxietyBanner',
      title: 'Dental Anxiety Banner',
      type: 'object',
      group: 'dentalAnxiety',
      fields: [
        defineField({
          name: 'eyebrow',
          type: 'string',
          description: 'e.g. "DENTAL CARE AT YOUR PACE"',
        }),

        defineField({
          name: 'title',
          type: 'string',
          description: 'e.g. "Nervous About Visiting the Dentist?"',
        }),

        defineField({
          name: 'text',
          type: 'text',
          rows: 3,
        }),

        //? Banner Image for the Dental Anxiety section
        defineField({
          name: 'image',
          title: 'Banner Image',
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative Text',
              type: 'string',
            }),
          ],
        }),

        defineField({
          name: 'linkLabel',
          type: 'string',
          description: 'e.g. "How We Can Help"',
        }),

        defineField({
          name: 'linkUrl',
          type: 'string',
          description: 'Internal path, e.g. /dental-anxiety',
        }),
      ],
    }),

    //! Feedbacks Section
    defineField({
      name: 'feedbacks',
      title: 'Feedbacks',
      type: 'object',
      group: 'feedbacks',
      fields: [
        defineField({name: 'eyebrow', type: 'string'}),
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'headingAccent', type: 'string'}),
        defineField({name: 'description', type: 'text', rows: 2}),
        defineField({
          // Items array for individual feedback entries
          name: 'items',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'feedback',
              fields: [
                {
                  name: 'text',
                  type: 'text',
                  rows: 3,
                },
                defineField({
                  name: 'rating',
                  type: 'number',
                  initialValue: 5,
                  // validation rule to ensure the rating field is required and within a valid range.
                  validation: (Rule) => Rule.required().integer().min(1).max(5),
                }),
                defineField({
                  name: 'image',
                  type: 'image',
                  options: {hotspot: true},
                  fields: [
                    defineField({
                      name: 'alt',
                      type: 'string',
                    }),
                  ],
                }),
                defineField({
                  name: 'author',
                  type: 'string',
                }),
                defineField({
                  name: 'authorLabel',
                  type: 'string',
                  initialValue: 'Patient',
                }),
              ],
              preview: {select: {title: 'author', subtitle: 'text', media: 'image'}},
            }),
          ],
        }),
      ],
    }),
  ],
})
