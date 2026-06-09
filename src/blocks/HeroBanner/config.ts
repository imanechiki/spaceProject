import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'

export const HeroBanner: Block = {
  slug: 'heroBanner',
  interfaceName: 'HeroBanner',
  imageURL: '/images/blocks/hero-banner.svg',
  imageAltText: 'Hero Banner block preview',
  fields: [
    { name: 'backgroundImage', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'mobileBackgroundImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
      admin: {
        description:
          'Optional alternate background image for mobile screens. If set, it will be used below the lg breakpoint.',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: false,
      admin: {
        description: 'Optional thumbnail image for the poster if the background is a video.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
    },
    link({ appearances: false }),
  ],
}
