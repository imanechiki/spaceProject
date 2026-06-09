'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Media } from '@/components/Media'
import type { TracksBlock as TracksBlockProps } from '@/payload-types'
import { SectionHeader } from '@/components/SectionHeader'
import { TrackCard, TrackImage, variants } from './components'

export const TracksBlock: React.FC<TracksBlockProps> = ({ eyebrow, heading, tracks }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number>(0)

  const handleMobileClick = (index: number) => {
    setMobileActiveIndex(index)
  }

  return (
    <section className="container flex flex-col gap-4 lg:gap-8">
      <SectionHeader eyebrow={eyebrow} heading={heading} />
      <motion.div
        className="flex flex-col gap-6 lg:hidden"
        variants={variants.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {tracks?.map((track, index) => {
          const image = track.image
          const hasImage = image && typeof image === 'object' && 'id' in image

          return (
            <div key={track.id || index} className="flex flex-col gap-4">
              <TrackCard
                content={track.content}
                enableLink={track.enableLink}
                link={track.link}
                isActive={mobileActiveIndex === index}
                onClick={() => handleMobileClick(index)}
              />
              {hasImage && mobileActiveIndex === index && (
                <div className="relative rounded-[20px]">
                  <Media
                    resource={image}
                    size="(max-width: 640px) 100vw, 1024px"
                    quality={80}
                    imgClassName="object-fill w-full h-full rounded-[20px]"
                    className="w-full h-full "
                  />
                </div>
              )}
            </div>
          )
        })}
      </motion.div>

      <div className="hidden lg:grid lg:grid-cols-[1fr_2fr] gap-8">
        <motion.div
          className="grid gap-4"
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {tracks?.map((track, index) => (
            <TrackCard
              key={track.id || index}
              content={track.content}
              enableLink={track.enableLink}
              link={track.link}
              isActive={activeIndex === index}
              onMouseEnter={() => setActiveIndex(index)}
            />
          ))}
        </motion.div>

        <div className="relative aspect-square lg:aspect-auto flex items-center justify-center overflow-hidden">
          <TrackImage images={tracks} activeIndex={activeIndex} />
        </div>
      </div>
    </section>
  )
}

export default TracksBlock
