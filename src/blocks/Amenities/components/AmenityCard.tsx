'use client'

import React from 'react'
import { motion, type Variants } from 'framer-motion'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import type { AmenitiesBlock } from '@/payload-types'

export interface AmenityCardProps {
  image: AmenitiesBlock['amenities'][0]['image']
  content: AmenitiesBlock['amenities'][0]['content']
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
}

export const AmenityCard: React.FC<AmenityCardProps> = ({ image, content }) => {
  return (
    <motion.div
      className="relative aspect-[5/7] rounded-[20px] overflow-hidden group"
      variants={cardVariants}
    >
      {image && typeof image === 'object' && 'id' in image && (
        <Media
          fill
          resource={image}
          size="(max-width: 640px) 50vw, 640px"
          imgClassName="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={false}
          quality={80}
        />
      )}


      <div className="absolute inset-x-0 bottom-0 p-4 lg:p-6">
        {content && (
          <div
            className="rounded-[20px] p-4  backdrop-blur-md bg-white/10 border-[0.5px] border-white/50 min-h-[250px]"
          >
            <RichText
              data={content}
              enableGutter={false}
              className="text-white [&_p]:text-white flex flex-col gap-4"
            />
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default AmenityCard
