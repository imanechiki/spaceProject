import type { CollectionConfig } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import {
  isConvertibleImage,
  convertImageToWebP,
  changeExtensionToWebP,
} from '../utilities/mediaConverter'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  hooks: {
    beforeChange: [
      async ({ data, req }) => {
        // Only process if there's a file being uploaded
        if (req.file && req.file.data) {
          const mimeType = req.file.mimetype

          // Convert images to WebP
          if (isConvertibleImage(mimeType)) {
            try {
              console.log(`Converting ${req.file.name} to WebP...`)

              // Convert to WebP
              const webpBuffer = await convertImageToWebP(req.file.data)

              // Update the file data
              req.file.data = webpBuffer
              req.file.mimetype = 'image/webp'
              req.file.name = changeExtensionToWebP(req.file.name)
              req.file.size = webpBuffer.length

              console.log(`Successfully converted to WebP: ${req.file.name}`)
            } catch (error) {
              console.error('Failed to convert image to WebP:', error)
            }
          }
        }

        return data
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
  ],
  upload: {
    mimeTypes: [
      'image/png',
      'image/jpeg',
      'image/gif',
      'image/webp',
      'image/svg+xml',
      'video/mp4',
      'video/webm',
      'video/ogg',
      'video/*',
      'application/pdf',
    ],
    adminThumbnail: 'xs',
    focalPoint: true,
    formatOptions: {
      format: 'webp',
      options: {
        quality: 85,
      },
    },
    imageSizes: [
      {
        name: 'xs',
        width: 320,
        formatOptions: { format: 'webp', options: { quality: 85 } },
      },
      {
        name: 'sm',
        width: 640,
        formatOptions: { format: 'webp', options: { quality: 85 } },
      },
      {
        name: 'md',
        width: 1024,
        formatOptions: { format: 'webp', options: { quality: 85 } },
      },
      {
        name: 'lg',
        width: 1920,
        formatOptions: { format: 'webp', options: { quality: 85 } },
      },
      {
        // OpenGraph image size (1.91:1 aspect ratio for social media)
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
        formatOptions: { format: 'webp', options: { quality: 85 } },
      },
      // Original is automatically stored by Payload
    ],
  },
}
