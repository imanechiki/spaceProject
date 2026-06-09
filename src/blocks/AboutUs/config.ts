import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'

export const AboutUs: Block = {
  slug: 'aboutUs',
  interfaceName: 'AboutUsBlock',
  imageURL: '/images/blocks/aboutus.svg',
  imageAltText: 'About Us block preview',
  labels: {
    plural: 'About Us Sections',
    singular: 'About Us',
  },
  fields: [
    {
      name: 'leftColumn',
      type: 'group',
      label: 'Left Column',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Text',
          admin: {
            description: 'Small text above the title (e.g., "About Us")',
          },
        },
        {
          name: 'title',
          type: 'richText',
          label: 'Title',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
        },
        {
          name: 'enableLink',
          type: 'checkbox',
          label: 'Enable Link',
        },
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_data, siblingData) => {
                return Boolean(siblingData?.enableLink)
              },
            },
          },
        }),
      ],
    },
    {
      name: 'rightColumn',
      type: 'group',
      label: 'Right Column',
      fields: [
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
        },
      ],
    },
  ],
}
