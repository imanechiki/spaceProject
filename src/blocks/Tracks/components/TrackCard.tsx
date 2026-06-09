'use client'
import React from 'react'
import { motion } from 'framer-motion'
import RichText from '@/components/RichText'
import DefaultButton from '@/components/Buttons/DefaultButton'
import type { TracksBlock as TracksBlockProps } from '@/payload-types'
import type { CMSLinkType } from '@/components/Link'
import { variants } from './variants'

export interface TrackCardProps {
  content: TracksBlockProps['tracks'][0]['content']
  enableLink?: boolean | null
  link?: TracksBlockProps['tracks'][0]['link']
  isActive: boolean
  onMouseEnter?: () => void
  onClick?: () => void
}

export const TrackCard: React.FC<TrackCardProps> = ({
  content,
  enableLink,
  link,
  isActive,
  onMouseEnter,
  onClick,
}) => (
  <motion.div
    variants={variants.item}
    className="relative p-4 lg:p-6 ultrawide:p-8 rounded-[20px] transition-all duration-300 cursor-pointer flex flex-col gap-4 border border-[#EDEDED] overflow-hidden"
    style={{
      backgroundColor: isActive ? 'black' : 'white',
    }}
    onMouseEnter={onMouseEnter}
    onClick={onClick}
  >
    <div 
      className={`absolute inset-0 tracks-card-overlay rounded-[20px] transition-opacity duration-300 ${
        isActive ? 'opacity-100' : 'opacity-0'
      }`}
    />
    
    {content && (
      <div className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-white [&_*]:text-white' : 'text-foreground'}`}>
        <RichText data={content} enableGutter={false} className='flex flex-col gap-4'/>
      </div>
    )}
    {enableLink && link?.label && (
      <div 
        className={`relative z-10 grid transition-all duration-300 ease-out ${
          isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <DefaultButton link={link as CMSLinkType} variant="primary" />
        </div>
      </div>
    )}
  </motion.div>
)
