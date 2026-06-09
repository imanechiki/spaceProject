'use client'
import React from 'react'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import DefaultButton from '@/components/Buttons/DefaultButton'
import type { HeroBanner as HeroBannerProps } from '@/payload-types'
import type { CMSLinkType } from '@/components/Link'

export const HeroBanner: React.FC<HeroBannerProps> = ({
  content,
  backgroundImage,
  mobileBackgroundImage,
  thumbnail,
  link,
}) => {
  
  return (
    <section className="relative w-full -inset-0 -mt-36 lg:-mt-60 h-screen overflow-hidden">
      {/* CSS animation replaces Framer Motion - same visual effect without the library overhead */}
      <div
        className="absolute inset-0 will-change-transform animate-hero-scale-in"
      >
        {mobileBackgroundImage &&
        typeof mobileBackgroundImage === 'object' &&
        'id' in mobileBackgroundImage ? (
          <>
            <div className="absolute inset-0 lg:hidden">
              <Media
                fill
                size="100vw"
                quality={80}
                priority
                resource={mobileBackgroundImage}
                imgClassName="object-cover"
              />
            </div>
            <div className="absolute inset-0 hidden lg:block">
              {backgroundImage && typeof backgroundImage === 'object' && 'id' in backgroundImage ? (
                <Media
                  fill
                  size="100vw"
                  quality={80}
                  priority
                  resource={backgroundImage}
                  imgClassName="object-cover"
                  poster={thumbnail || undefined}
                />
              ) : (
                <div className="h-full w-full bg-black" />
              )}
            </div>
          </>
        ) : backgroundImage && typeof backgroundImage === 'object' && 'id' in backgroundImage ? (
          <Media
            fill
            size="100vw"
            priority
            quality={80}
            resource={backgroundImage}
            imgClassName="object-cover"
            poster={thumbnail || undefined}
          />
        ) : (
          <div className="h-full w-full bg-black" />
        )}
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-10 hero-gradient"
      />
      <div
        className={`container z-20 relative flex flex-col items-center h-full gap-6 md:gap-8 justify-center w-full md:2/3 lg:w-1/2`}
      >
        {content && (
          <RichText
            data={content}
            className="text-center text-background"
          />
        )}
        {link?.label && (
          <DefaultButton link={link as CMSLinkType} />
        )}
      </div>
    </section>
  )
}

export default HeroBanner