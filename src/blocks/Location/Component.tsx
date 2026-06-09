'use client'

import React, { useRef, useEffect, useState } from 'react'
import type { LocationBlock as LocationBlockProps } from '@/payload-types'
import { SectionHeader } from '@/components/SectionHeader'
import RichText from '@/components/RichText'
import { LocationCard } from './components'

export const LocationBlock: React.FC<LocationBlockProps> = ({
  eyebrow,
  heading,
  description,
  locations,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftColumnRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!locations || locations.length === 0) return

    const container = containerRef.current
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]

    if (!container || cards.length === 0) return

    let ctx: ReturnType<typeof import('gsap').gsap.context> | null = null

    // Dynamically import GSAP to reduce initial bundle size
    const initGsap = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        // Create scroll triggers for each card
        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
          })
        })
      }, container)
    }

    initGsap()

    return () => {
      ctx?.revert()
    }
  }, [locations])

  if (!locations || locations.length === 0) return null

  return (
    <section ref={containerRef} className="bg-foreground py-10 lg:py-12">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
          {/* Left Column - Sticky content */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div ref={leftColumnRef} className="flex flex-col gap-4">
              <SectionHeader
                eyebrow={eyebrow}
                heading={heading}
                className="[&_span]:text-silver [&_.text-gray]:text-silver text-white relative z-10"
              />

              {description && (
                <div className="relative">
                  <div
                    className="absolute -inset-4 rounded-[20px] transition-opacity duration-500 location-overlay"
                    style={{ opacity: activeIndex >= 0 ? 1 : 0 }}
                  />
                  <RichText
                    data={description}
                    enableGutter={false}
                    className="relative z-10 text-white [&_p]:text-white [&_h3]:text-white [&_h4]:text-white [&_h5]:text-white [&_li]:text-white"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {locations.map((location, index) => (
              <LocationCard
                key={location.id || index}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                location={location}
                isActive={index === activeIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationBlock
