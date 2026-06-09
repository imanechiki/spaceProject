import React, { Fragment } from 'react'
import dynamic from 'next/dynamic'

import type { Page } from '@/payload-types'

const CallToActionBlock = dynamic(() => import('@/blocks/CallToAction/Component').then(mod => ({ default: mod.CallToActionBlock })))
const ContentBlock = dynamic(() => import('@/blocks/Content/Component').then(mod => ({ default: mod.ContentBlock })))
const MediaBlock = dynamic(() => import('@/blocks/MediaBlock/Component').then(mod => ({ default: mod.MediaBlock })))
const ArchiveBlock = dynamic(() => import('@/blocks/ArchiveBlock/Component').then(mod => ({ default: mod.ArchiveBlock })))
const FAQ = dynamic(() => import('@/blocks/FAQ/Component'))
const HeroBanner = dynamic(() => import('@/blocks/HeroBanner/Component'))
const ContactFormBlock = dynamic(() => import('@/blocks/ContactFormBlock/Component').then(mod => ({ default: mod.ContactFormBlockComponent })))
const AboutUsBlock = dynamic(() => import('@/blocks/AboutUs/Component').then(mod => ({ default: mod.AboutUsBlock })))
const StatsGridBlock = dynamic(() => import('@/blocks/StatsGrid/Component').then(mod => ({ default: mod.StatsGridBlock })))
const CultureCommunityBlock = dynamic(() => import('@/blocks/CultureCommunity/Component').then(mod => ({ default: mod.CultureCommunityBlock })))
const TracksBlock = dynamic(() => import('@/blocks/Tracks/Component').then(mod => ({ default: mod.TracksBlock })))
const AmenitiesBlock = dynamic(() => import('@/blocks/Amenities/Component').then(mod => ({ default: mod.AmenitiesBlock })))
const LocationBlock = dynamic(() => import('@/blocks/Location/Component').then(mod => ({ default: mod.LocationBlock })))

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  mediaBlock: MediaBlock,
  faq: FAQ,
  heroBanner: HeroBanner,
  contactFormBlock: ContactFormBlock,
  aboutUs: AboutUsBlock,
  statsGrid: StatsGridBlock,
  cultureCommunity: CultureCommunityBlock,
  tracks: TracksBlock,
  amenities: AmenitiesBlock,
  location: LocationBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div key={index} className={`mb-8 lg:mb-16 xl:mb-20 ${index === 0 ? 'mt-16 lg:mt-20' : ''}`} >
                  <Block {...(block as any)} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
