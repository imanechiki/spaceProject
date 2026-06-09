'use client'

import React from 'react'
import type { AmenitiesBlock } from '@/payload-types'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CustomCarouselNext,
  CustomCarouselPrevious,
} from '@/components/ui/carousel'
import { AmenityCard } from './AmenityCard'

export interface MobileCarouselProps {
  amenities: AmenitiesBlock['amenities']
}

export const MobileCarousel: React.FC<MobileCarouselProps> = ({ amenities }) => {
  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full flex flex-col gap-4"
    >
      <CarouselContent className="-ml-4">
        {amenities.map((amenity, index) => (
          <CarouselItem
            key={amenity.id || index}
            className="pl-4 basis-[85%] md:basis-1/2"
          >
            <AmenityCard image={amenity.image} content={amenity.content} />
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="flex items-center justify-center gap-4">
        <CustomCarouselPrevious />
        <CustomCarouselNext />
      </div>
    </Carousel>
  )
}

export default MobileCarousel
