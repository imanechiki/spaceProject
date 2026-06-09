import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  UnorderedListFeature,
  OrderedListFeature,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  LinkFeature,
  BlockquoteFeature,
} from '@payloadcms/richtext-lexical'

export const CultureCommunity: Block = {
  slug: 'cultureCommunity',
  interfaceName: 'CultureCommunityBlock',
  imageURL: '/images/blocks/culture-community.svg',
  imageAltText: 'Culture & Community block preview',
  labels: {
    plural: 'Culture & Community Sections',
    singular: 'Culture & Community',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
      label: 'Content',
      required: true,
      admin: {
        description: 'Main content with full rich text capabilities - headings, lists, links, and more.',
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            UnorderedListFeature(),
            OrderedListFeature(),
            BoldFeature(),
            ItalicFeature(),
            UnderlineFeature(),
            BlockquoteFeature(),
            LinkFeature({
              enabledCollections: ['pages', 'posts'],
            }),
          ]
        },
      }),
    },
    {
      name: 'backgroundImages',
      type: 'array',
      label: 'Background Images',
      required: true,
      minRows: 1,
      admin: {
        description: 'Add multiple background images that will automatically rotate every 1-2 seconds.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'transitionDuration',
      type: 'number',
      label: 'Image Change Interval (seconds)',
      defaultValue: 2,
      min: 1,
      max: 10,
      admin: {
        description: 'How many seconds before switching to the next background image.',
      },
    },
  ],
}
