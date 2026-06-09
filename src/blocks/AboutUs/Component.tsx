'use client'
import React from 'react'
import { motion } from 'framer-motion'
import RichText from '@/components/RichText'
import DefaultButton from '@/components/Buttons/DefaultButton'
import { SectionHeader } from '@/components/SectionHeader'
import type { AboutUsBlock as AboutUsBlockProps } from '@/payload-types'
import type { CMSLinkType } from '@/components/Link'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

const rightColumnVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

export const AboutUsBlock: React.FC<AboutUsBlockProps> = ({
  leftColumn,
  rightColumn,
}) => {
  return (
    <section className="container relative w-full overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-0">
      <motion.div
        className="flex flex-col justify-between items-start gap-4 lg:gap-0"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        <SectionHeader
          eyebrow={leftColumn?.eyebrow}
          heading={leftColumn?.title}
          as="div"
        />

        {leftColumn?.enableLink && leftColumn?.link?.label && (
          <motion.div variants={itemVariants}>
            <DefaultButton
              link={leftColumn.link as CMSLinkType}
              variant="secondary"
            />
          </motion.div>
        )}
      </motion.div>

      <motion.div
        className="flex flex-col justify-start"
        variants={rightColumnVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {rightColumn?.content && (
          <RichText
            data={rightColumn.content}
            enableGutter={false}
          />
        )}
      </motion.div>
    </section>
  )
}

export default AboutUsBlock
