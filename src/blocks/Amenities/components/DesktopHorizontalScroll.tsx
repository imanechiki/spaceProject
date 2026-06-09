'use client'

import React, { useRef, useEffect } from 'react'
import type { AmenitiesBlock } from '@/payload-types'
import { AmenityCard } from './AmenityCard'

export interface DesktopHorizontalScrollProps {
  amenities: AmenitiesBlock['amenities']
}

export const DesktopHorizontalScroll: React.FC<DesktopHorizontalScrollProps> = ({ amenities }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const scrollContainer = scrollContainerRef.current

    if (!container || !scrollContainer) return

    let ctx: ReturnType<typeof import('gsap').gsap.context> | null = null

    // Dynamically import GSAP to reduce initial bundle size
    const initGsap = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const scrollWidth = scrollContainer.scrollWidth
      const viewportWidth = container.offsetWidth
      const scrollDistance = scrollWidth - viewportWidth

      ctx = gsap.context(() => {
        gsap.to(scrollContainer, {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      }, container)
    }

    initGsap()

    return () => {
      ctx?.revert()
    }
  }, [amenities])

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <div
        ref={scrollContainerRef}
        className="flex gap-6"
        style={{ width: 'max-content' }}
      >
        {amenities.map((amenity, index) => (
          <div
            key={amenity.id || index}
            className="w-[400px] flex-shrink-0"
          >
            <AmenityCard image={amenity.image} content={amenity.content} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default DesktopHorizontalScroll
