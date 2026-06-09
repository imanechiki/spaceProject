import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  fields: [
    {
      name: 'logo',
      label: 'Footer Logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    link({
      overrides: {
        name: 'link',
        label: 'Logo Link',
      },
    }),
    {
      name: 'location',
      label: 'Location',
      type: 'text',
      required: true,
    },
    {
      name: 'socialLinks',
      label: 'Social Media Links',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'text',
          label: 'Social Media Platform',
          required: true,
          admin: {
            description: 'Name of the platform (e.g., Facebook, Instagram)',
          },
        },
        {
          name: 'icon',
          label: 'Icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
          admin: {
            description: 'Upload the social media icon (SVG or PNG recommended)',
          },
        },
        {
          name: 'url',
          type: 'text',
          label: 'Social Media URL',
          required: true,
        },
      ],
    },
    {
      name: 'copyrightText',
      label: 'Copyright Text',
      type: 'text',
      defaultValue: 'RoaRing Pines',
      admin: {
        description: 'The company/brand name to display in the copyright (e.g., "RoaRing Pines")',
      },
    },
  ],
  hooks: { afterChange: [revalidateFooter] },
}
