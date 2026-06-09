'use client'
import React, { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'
import type { StatsGridBlock as StatsGridBlockProps } from '@/payload-types'

// Animated counter component for main stat only
const CountUpNumber: React.FC<{
  value: number | string | null | undefined
  className?: string
}> = ({ value, className }) => {
  const ref = React.useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const numericValue = typeof value === 'string' ? parseInt(value, 10) : (value ?? 0)
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (isInView) {
      animate(count, isNaN(numericValue) ? 0 : numericValue, {
        duration: 2.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      })
    }
  }, [isInView, numericValue, count])

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  )
}

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
}

const mainStatVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
}

const lineVariants = {
  hidden: { opacity: 0, scaleY: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleY: 1,
    scaleX: 1,
    transition: {
      duration: 0.5,
      delay: 0.3,
      ease: 'easeOut' as const,
    },
  },
}

export const StatsGridBlock: React.FC<StatsGridBlockProps> = ({
  mainStat,
  gridStats,
}) => {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden py-10 lg:py-12 bg-black"
    >
      <div className="absolute inset-0 z-20 pointer-events-none overlay" />

      <div className="container relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_2fr] gap-8 lg:gap-12 items-center">
          {mainStat && (
            <motion.div
              className="flex flex-col gap-3"
              variants={mainStatVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <CountUpNumber
                value={mainStat.number}
                className="text-background text-center text-6xl lg:text-8xl xl:text-[120px] text-bold leading-none tracking-[0.02em] font-bold"
              />
              {mainStat.label && (
                <motion.h4
                  className="text-background text-center font-medium will-change-[opacity,transform]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {mainStat.label}
                </motion.h4>
              )}
            </motion.div>
          )}

          {/* Separator line - horizontal on mobile, vertical on desktop */}
          <motion.div
            className="w-full h-px lg:w-px lg:h-full bg-white origin-center"
            variants={lineVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          />

          {gridStats && gridStats.length > 0 && (
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-6 lg:gap-y-8 items-center"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {gridStats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col gap-3"
                  variants={itemVariants}
                >
                  <div className="flex items-center justify-center gap-0.5">
                    <span className="text-4xl lg:text-6xl xl:text-[66px] text-bold leading-none tracking-[0.02em] text-white/50 text-center font-bold">
                      {stat.number}
                    </span>
                    {stat.suffix && (
                      <span className="text-4xl lg:text-6xl xl:text-[66px] text-bold leading-none tracking-[0.02em] text-white/50 text-center font-bold">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  {stat.label && (
                    <h6 className="text-white/50 text-center">
                      {stat.label}
                    </h6>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

export default StatsGridBlock
