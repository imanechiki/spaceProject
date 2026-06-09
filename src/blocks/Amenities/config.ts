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

export const Amenities: Block = {
  slug: 'amenities',
  interfaceName: 'AmenitiesBlock',
  imageURL: '/images/blocks/amenities.svg',
  imageAltText: 'Amenities block preview',
  labels: {
    plural: 'Amenities Sections',
    singular: 'Amenities',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow Text',
      admin: {
        description: 'Small text above the heading (e.g., "Amenities")',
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
      name: 'amenities',
      type: 'array',
      label: 'Amenity Items',
      required: true,
      minRows: 1,
      admin: {
        description: 'Add amenity cards that will appear in the carousel',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Background Image',
          admin: {
            description: 'Background image for the amenity card',
          },
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
          required: true,
          admin: {
            description: 'Title and description that appears over the image',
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
      ],
    },
  ],
}
