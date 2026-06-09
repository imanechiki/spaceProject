'use client'

import React from 'react'
import { ContactFormBlock as ContactFormCMSProps } from '@/payload-types'
import { motion } from 'framer-motion'
import { ContactForm } from '@/components/Forms/ContactForm'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

export const ContactFormBlockComponent: React.FC<
  ContactFormCMSProps & { disableInnerContainer?: boolean }
> = ({ sideContent, topContent, bottomContent, media }) => {
  return (
    <section className="container grid grid-cols-1 lg:grid-cols-[1fr_auto_2fr] gap-8 lg:gap-16 ultrawide:gap-32" id="contact">
      <motion.div
        className="grid grid-rows-[auto_1fr] gap-4 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {sideContent && (
          <motion.div variants={itemVariants}>
            <RichText data={sideContent} />
          </motion.div>
        )}

        <motion.div
          className="grid grid-cols-2 items-center gap-4"
          variants={itemVariants}
        >
          {bottomContent && (
            <motion.div variants={itemVariants}>
              <RichText data={bottomContent} />
            </motion.div>
          )}
          <motion.div variants={itemVariants}>
            <Media resource={media} size="(max-width: 1024px) 50vw, 320px" quality={80} />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="w-full h-px lg:w-px lg:h-auto bg-ring" />

      <motion.div
        className="grid gap-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
      >
        {topContent && <RichText data={topContent}  className='text-center w-full lg:w-2/3 mx-auto' />}
        <ContactForm />
      </motion.div>
    </section>
  )
}
