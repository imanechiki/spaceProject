'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import type { CultureCommunityBlock as CultureCommunityBlockProps } from '@/payload-types'

export const CultureCommunityBlock: React.FC<CultureCommunityBlockProps> = ({
  content,
  backgroundImages,
  transitionDuration = 2,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const images = backgroundImages || []
  const hasImages = images.length > 0

  const nextImage = useCallback(() => {
    if (images.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }
  }, [images.length])

  useEffect(() => {
    if (images.length <= 1) return

    const interval = setInterval(nextImage, (transitionDuration ?? 2) * 1000)
    return () => clearInterval(interval)
  }, [nextImage, transitionDuration, images.length])

  return (
    <section className="relative w-full overflow-hidden lg:aspect-video">

      <div className="relative z-20 py-0 lg:py-10 lg:absolute lg:inset-0 lg:h-full lg:flex lg:items-center">
        <motion.div
          className="w-full lg:w-1/2 ultrawide:w-2/5 lg:mr-auto"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="bg-background p-4 lg:p-12 shadow-2xl lg:rounded-tr-[20px] lg:rounded-br-[20px] ">
            {content && (
              <RichText
                data={content}
                enableGutter={false}
                className="text-foreground flex flex-col gap-y-3"
              />
            )}
          </div>
        </motion.div>
      </div>

      <div className="relative w-full aspect-video lg:absolute lg:inset-0">
        <div className="absolute inset-0">
          {hasImages ? (
            images.map((item, index) => (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: index === currentIndex ? 1 : 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              >
                {item?.image &&
                  typeof item.image === 'object' &&
                  'id' in item.image && (
                    <Media
                      fill
                      size="(min-width: 1024px) 50vw, 100vw"
                      quality={80}
                      resource={item.image}
                      imgClassName="object-cover"
                    />
                  )}
              </motion.div>
            ))
          ) : (
            <div className="absolute inset-0 bg-foreground" />
          )}
        </div>
      </div>

    </section>
  )
}

export default CultureCommunityBlock
