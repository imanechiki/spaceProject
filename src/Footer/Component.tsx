'use client'
import React from 'react'
import Link from 'next/link'
import { Media } from '@/components/Media'
import type { Footer as FooterType } from '@/payload-types'

type FooterLink = NonNullable<FooterType['link']>

const resolveHref = (link?: FooterLink) => {
  if (!link) return null

  if (link.type === 'reference') {
    const reference = link.reference

    if (
      reference &&
      typeof reference.value === 'object' &&
      reference.value !== null &&
      'slug' in reference.value &&
      reference.value.slug
    ) {
      const slug = reference.value.slug as string
      const base = reference.relationTo !== 'pages' ? `/${reference.relationTo}` : ''

      return `${base}/${slug}`
    }

    return null
  }

  return link.url ?? null
}

export function FooterClient({ footerData }: { footerData: Partial<FooterType> | null }) {
  const {
    socialLinks: rawSocialLinks = [],
    logo,
    link,
    location,
    copyrightText = 'RoaRing Pines',
  } = footerData || {}

  const logoLinkHref = resolveHref(link) || '/'

  type SocialLink = NonNullable<FooterType['socialLinks']>[number]
  const socialLinks: SocialLink[] = Array.isArray(rawSocialLinks) ? rawSocialLinks : []

  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-black">
      <div className="flex flex-col items-center justify-center py-10 lg:py-12 container gap-6 lg:gap-8">
        {logo && (
          <Link href={logoLinkHref} className="w-24 lg:w-28">
            <Media
              resource={logo}
              size="120px"
              imgClassName="w-full h-full object-contain"
            />
          </Link>
        )}
        <div className="flex flex-col items-center justify-center gap-4">

        {location && (
            <p className="text-white text-xl lg:text-2xl font-bold tracking-[-0.06em] text-center">{location}</p>
        )}

        {socialLinks.length > 0 && (
          <div className="flex items-center justify-center gap-4 lg:gap-8">
            {socialLinks.map((socialLink, index) => {
              if (!socialLink) return null

              const { platform, url, icon } = socialLink
              if (!url) return null

              const iconResource = typeof icon === 'object' && icon !== null ? icon : undefined
              const ariaLabel = iconResource?.alt || platform || 'social media link'

              return (
                <Link
                  href={url}
                  key={index}
                  className="inline-flex items-center justify-center  text-white hover:opacity-80 transition-opacity"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                >
                  {iconResource && (
                    <Media
                      resource={iconResource}
                      alt={iconResource.alt || `${platform ?? 'social'} icon`}
                      size="32px"
                      imgClassName="w-full h-full object-cover"
                      className='w-6 h-6 lg:w-8 lg:h-8'
                    />
                  )}
                </Link>
              )
            })}
          </div>
        )}
        </div>

        <div className="text-silver text-base lg:text-lg tracking-[-0.02em] text-center">
          © {currentYear} {copyrightText}. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
