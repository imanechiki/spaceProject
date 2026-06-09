'use client'

import React, { forwardRef } from 'react'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import DefaultButton from '@/components/Buttons/DefaultButton'
import type { LocationBlock } from '@/payload-types'

export interface LocationCardProps {
  location: LocationBlock['locations'][0]
  isActive: boolean
}

export const LocationCard = forwardRef<HTMLDivElement, LocationCardProps>(
  ({ location, isActive }, ref) => {
    const { image, content, link } = location

    return (
      <div
        ref={ref}
        className="location-card rounded-[30px] bg-white p-4 flex flex-col sm:flex-row gap-4 transition-opacity duration-500"
        style={{ opacity: isActive ? 1 : 0.3 }}
      >
        {image && typeof image === 'object' && 'id' in image && (
          <div className="relative w-full flex-1 aspect-[4/3] sm:aspect-square rounded-[20px] overflow-hidden flex-shrink-0">
            <Media
              fill
              resource={image}
              size="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
              imgClassName="object-cover"
              priority={false}
              quality={80}
            />
          </div>
        )}

        <div className="flex flex-col justify-between flex-1">
          {content && (
            <RichText
              data={content}
              enableGutter={false}
              className="text-foreground flex flex-col gap-4"
            />
          )}

          {link && link.label && (
              <DefaultButton
                link={link}
                variant="secondary"
                className='self-start'
              >
                {link.label}
              </DefaultButton>
          )}
        </div>
      </div>
    )
  },
)

LocationCard.displayName = 'LocationCard'

export default LocationCard
