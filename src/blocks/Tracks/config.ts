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
  BlockquoteFeature,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'

export const Tracks: Block = {
  slug: 'tracks',
  interfaceName: 'TracksBlock',
  imageURL: '/images/blocks/tracks.svg',
  imageAltText: 'Tracks block preview',
  labels: {
    plural: 'Tracks Sections',
    singular: 'Tracks',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow Text',
      admin: {
        description: 'Small text above the heading (e.g., "Tracks")',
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
      name: 'tracks',
      type: 'array',
      label: 'Track Items',
      required: true,
      minRows: 1,
      admin: {
        description: 'Add track items that will appear on the left side',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Track Image',
          admin: {
            description: 'Image that reveals when hovering this track',
          },
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
          required: true,
          admin: {
            description: 'Track content with full rich text support - headings, lists, links, and more',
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
                BlockquoteFeature(),
                LinkFeature({
                  enabledCollections: ['pages', 'posts'],
                }),
              ]
            },
          }),
        },
        {
          name: 'enableLink',
          type: 'checkbox',
          label: 'Enable Link',
          defaultValue: false,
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
  ],
}
