'use client'

import React from 'react'
import Image from 'next/image'
import DefaultButton from '@/components/Buttons/DefaultButton'
import { motion, useAnimationControls } from 'framer-motion'
import { useEffect } from 'react'

const NumberShape = ({
  children,
  isCircle = false,
  controls,
}: {
  children: React.ReactNode
  isCircle?: boolean
  controls?: ReturnType<typeof useAnimationControls>
}) => (
  <motion.div
    animate={controls}
    className={`relative w-20 h-20 md:w-28 md:h-28 lg:w-36 lg:h-36 xl:w-44 xl:h-44 
      ${isCircle ? 'rounded-full' : 'rounded-2xl md:rounded-3xl'} 
      bg-gradient-to-br from-zinc-800 via-zinc-900 to-black 
      border border-zinc-700/50 shadow-2xl shadow-black/50 
      flex items-center justify-center backdrop-blur-sm`}
  >
    <span className="text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold background drop-shadow-lg">
      {children}
    </span>
    {/* Shine effect */}
    <div
      className={`absolute inset-0 ${isCircle ? 'rounded-full' : 'rounded-2xl md:rounded-3xl'} 
        bg-gradient-to-tr from-transparent via-white/5 to-transparent`}
    />
  </motion.div>
)

const Particle = ({
  delay,
  x,
  y,
  size,
}: {
  delay: number
  x: number
  y: number
  size: number
}) => (
  <motion.div
    className="absolute rounded-full bg-white"
    style={{ width: size, height: size }}
    initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
    animate={{
      scale: [0, 1, 0],
      opacity: [0, 0.8, 0],
      x: [0, x],
      y: [0, y],
    }}
    transition={{
      duration: 0.5,
      delay,
      repeat: Infinity,
      repeatDelay: 2.5,
      ease: 'easeOut',
    }}
  />
)

export default function NotFound() {
  const firstFourControls = useAnimationControls()
  const zeroControls = useAnimationControls()
  const secondFourControls = useAnimationControls()

  useEffect(() => {
    let isMounted = true

    const animateSequence = async () => {
      if (!isMounted) return

      try {
        await firstFourControls.start({
          x: [0, -30, 15, 0],
          rotate: [0, -15, 5, 0],
          transition: {
            duration: 0.5,
            times: [0, 0.3, 0.7, 1],
            ease: 'easeOut',
          },
        })

        if (!isMounted) return

        await zeroControls.start({
          x: [0, 25, -10, 5, 0],
          scale: [1, 0.85, 1.1, 0.95, 1],
          transition: {
            duration: 0.5,
            times: [0, 0.2, 0.5, 0.7, 1],
            ease: 'easeOut',
          },
        })

        if (!isMounted) return

        await new Promise((resolve) => setTimeout(resolve, 400))

        if (!isMounted) return

        await secondFourControls.start({
          x: [0, 30, -15, 0],
          rotate: [0, 15, -5, 0],
          transition: {
            duration: 0.5,
            times: [0, 0.3, 0.7, 1],
            ease: 'easeOut',
          },
        })

        if (!isMounted) return

        await zeroControls.start({
          x: [0, -25, 10, -5, 0],
          scale: [1, 0.85, 1.1, 0.95, 1],
          transition: {
            duration: 0.5,
            times: [0, 0.2, 0.5, 0.7, 1],
            ease: 'easeOut',
          },
        })

        if (!isMounted) return

        await new Promise((resolve) => setTimeout(resolve, 1000))

        if (isMounted) {
          animateSequence()
        }
      } catch {
      }
    }

    const timeout = setTimeout(animateSequence, 500)
    
    return () => {
      isMounted = false
      clearTimeout(timeout)
    }
  }, [firstFourControls, zeroControls, secondFourControls])

  return (
    <section
      className="relative w-full -mt-32 min-h-screen overflow-hidden bg-black/10"
    >
      <div className="absolute inset-0 z-[1]">
        <Image
          src="/images/car.webp"
          alt="car image"
          fill
          sizes="100vw"
          className="object-cover object-right lg:object-center opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      </div>

      <div className="absolute inset-0 opacity-30 z-[5]">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-zinc-700 to-zinc-800 rounded-full blur-33xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      <div className="container relative z-[10] text-background flex flex-col items-center justify-center gap-4 h-screen">
        <div className="flex flex-col items-center justify-center h-full w-full">
          <div className="flex flex-col items-center text-center gap-6 md:gap-8 lg:gap-10">
            <div className="flex items-center justify-center gap-3 md:gap-4 lg:gap-6 relative">
              <NumberShape controls={firstFourControls}>4</NumberShape>

              <div className="relative">
                <NumberShape isCircle controls={zeroControls}>
                  0
                </NumberShape>

                <div className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none">
                  <Particle delay={0.85} x={-30} y={-40} size={8} />
                  <Particle delay={0.9} x={-25} y={30} size={6} />
                  <Particle delay={0.95} x={-40} y={0} size={5} />
                  <Particle delay={0.87} x={-20} y={-25} size={4} />
                </div>

                <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none">
                  <Particle delay={2.25} x={30} y={-40} size={8} />
                  <Particle delay={2.3} x={25} y={30} size={6} />
                  <Particle delay={2.35} x={40} y={0} size={5} />
                  <Particle delay={2.27} x={20} y={-25} size={4} />
                </div>
              </div>

              <NumberShape controls={secondFourControls}>4</NumberShape>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              Off Track
            </motion.h1>

            <motion.div
              className="text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed text-zinc-400 text-center max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <p className='text-white'>
                {
                  "Looks like this page took a wrong turn. Let us get you back on track to explore spaceProject's racing programs and motorsports legacy."
                }
              </p>
            </motion.div>

            <motion.div
              className="pt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <DefaultButton href="/">
                Return to Home
              </DefaultButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
