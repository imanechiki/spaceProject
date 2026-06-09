'use client'
import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Media } from '@/components/Media'
import type { TracksBlock as TracksBlockProps } from '@/payload-types'
import { EASE_CURVE } from './variants'

export interface TrackImageProps {
  images: TracksBlockProps['tracks']
  activeIndex: number
}

export const TrackImage: React.FC<TrackImageProps> = ({ images, activeIndex }) => {
  if (!images || images.length === 0) return null

  const safeIndex = Math.min(Math.max(activeIndex, 0), images.length - 1)
  const active = images[safeIndex]
  const activeImage =
    active?.image && typeof active.image === 'object' && 'id' in active.image ? active.image : null

  if (!activeImage) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={active?.id || safeIndex}
        className="absolute inset-0 flex items-center justify-center"
        initial={{ clipPath: 'inset(0% 0 100% 0)' }}
        animate={{ clipPath: 'inset(0% 0 0% 0)' }}
        exit={{ clipPath: 'inset(0% 0 100% 0)' }}
        transition={{ duration: 1.2, ease: EASE_CURVE }}
      >
        <Media
          fill
          size="(max-width: 1280px) 600px, (max-width: 1536px) 750px, 1024px"
          priority={safeIndex === 0}
          quality={80}
          resource={activeImage}
          pictureClassName="relative block w-full h-full overflow-hidden rounded-[20px]"
          imgClassName="object-fill"
          className="w-full h-full"
        />
      </motion.div>
    </AnimatePresence>
  )
}
