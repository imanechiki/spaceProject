'use client'
import React from 'react'
import { motion } from 'framer-motion'
import RichText from '@/components/RichText'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { cn } from '@/utilities/ui'

type EaseCurve = [number, number, number, number]

const EASE_CURVE: EaseCurve = [0.25, 0.46, 0.45, 0.94]

const variants = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE_CURVE },
    },
  },
  line: {
    hidden: { scaleX: 0, originX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.8, ease: EASE_CURVE },
    },
  },
}

export interface SectionHeaderProps {
  eyebrow?: string | null
  heading?: DefaultTypedEditorState | null
  className?: string
  as?: 'header' | 'div'
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  className,
  as: Component = 'header',
}) => {
  const MotionComponent = motion[Component]

  return (
    <MotionComponent
      className={cn('flex flex-col gap-4', className)}
      variants={variants.container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      {eyebrow && (
        <motion.div className="flex items-center gap-4" variants={variants.item}>
          <motion.span
            className="w-8 lg:w-28 bg-gray h-[1px]"
            variants={variants.line}
          />
          <span className="text-xl lg:text-[25px] leading-none tracking-[0.06em] text-gray font-medium">
            {eyebrow}
          </span>
        </motion.div>
      )}
      {heading && (
        <motion.div variants={variants.item}>
          <RichText
            data={heading}
            enableGutter={false}
          />
        </motion.div>
      )}
    </MotionComponent>
  )
}

export default SectionHeader
