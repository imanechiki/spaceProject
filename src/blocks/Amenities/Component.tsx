'use client'

import React from 'react'
import type { AmenitiesBlock as AmenitiesBlockProps } from '@/payload-types'
import { SectionHeader } from '@/components/SectionHeader'
import { DesktopHorizontalScroll, MobileCarousel } from './components'

export const AmenitiesBlock: React.FC<AmenitiesBlockProps> = ({
  eyebrow,
  heading,
  amenities,
}) => {
  if (!amenities || amenities.length === 0) return null

  return (
    <section className="flex flex-col gap-4 lg:gap-8">
      <div className="container">
        <SectionHeader eyebrow={eyebrow} heading={heading} />
      </div>

      <div className="lg:hidden container">
        <MobileCarousel amenities={amenities} />
      </div>

      <div className="hidden lg:block">
        <div className="container">
          <DesktopHorizontalScroll amenities={amenities} />
        </div>
      </div>
    </section>
  )
}

export default AmenitiesBlock
