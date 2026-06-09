import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  UnorderedListFeature,
  OrderedListFeature,
  LinkFeature,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'

export const Location: Block = {
  slug: 'location',
  interfaceName: 'LocationBlock',
  imageURL: '/images/blocks/location.svg',
  imageAltText: 'Location block preview',
  labels: {
    plural: 'Location Sections',
    singular: 'Location',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow Text',
      admin: {
        description: 'Small text above the heading (e.g., "Our Location")',
      },
    },
    {
      name: 'heading',
      type: 'richText',
      label: 'Heading',
      required: true,
      admin: {
        description: 'Main heading with rich text support for mixed styling',
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            BoldFeature(),
            ItalicFeature(),
            UnderlineFeature(),
          ]
        },
      }),
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Description',
      admin: {
        description: 'Rich text description that appears below the heading on the left side',
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h3', 'h4', 'h5', 'h6'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            BoldFeature(),
            ItalicFeature(),
            UnderlineFeature(),
            UnorderedListFeature(),
            OrderedListFeature(),
            LinkFeature({
              enabledCollections: ['pages', 'posts'],
            }),
          ]
        },
      }),
    },
    {
      name: 'locations',
      type: 'array',
      label: 'Location Cards',
      required: true,
      minRows: 1,
      admin: {
        description: 'Add location cards that will appear on the right side with scroll animations',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Image',
          admin: {
            description: 'Image for the location card',
          },
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
          required: true,
          admin: {
            description: 'Title, distance, and description for the location',
          },
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h3', 'h4', 'h5', 'h6'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                BoldFeature(),
                ItalicFeature(),
                UnderlineFeature(),
              ]
            },
          }),
        },
        link({
          appearances: false,
          overrides: {
            name: 'link',
            label: 'Link (Optional)',
            admin: {
              description: 'Optional link for "Learn More"',
            },
          },
        }),
      ],
    },
  ],
}
