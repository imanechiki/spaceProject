import Link from 'next/link'
import React from 'react'

import { cn } from '@/utilities/ui'
import { bubbleNavClasses, StructuredNavItem } from '../Nav'
import { Button } from '@/components/ui/button'

type HeaderMobileProps = {
  bubbleItem?: StructuredNavItem
  hasNavItems: boolean
  isMobileNavOpen: boolean
  logoSlot?: React.ReactNode
  mobileItems: StructuredNavItem[]
  onNavigate: () => void
  onToggle: () => void
}

const mobileLinkClasses =
  "relative z-[1] font-poppins text-[16px] uppercase tracking-[0.19em] text-white/80 transition-colors duration-200 hover:text-white after:pointer-events-none after:absolute after:left-0 after:right-0 after:bottom-1 after:h-[5px] after:bg-[#FF2A32] after:content-[''] after:-z-10 after:origin-left after:scale-x-0 after:opacity-0 after:transition-all after:duration-300 after:ease-out hover:after:scale-x-100 hover:after:opacity-100"
const mobileActiveClasses = 'text-white after:scale-x-100 after:opacity-100 font-semibold'

export const HeaderMobile = React.memo(
  ({
    bubbleItem,
    hasNavItems,
    isMobileNavOpen,
    logoSlot,
    mobileItems,
    onNavigate,
    onToggle,
  }: HeaderMobileProps) => (
    <>
      <div className="flex items-center justify-between gap-3 lg:hidden">
        {hasNavItems ? (
          <Button
            type="button"
            onClick={onToggle}
            aria-controls="mobile-primary-navigation"
            aria-expanded={isMobileNavOpen}
            className="relative inline-flex h-10 w-10 items-center justify-center  bg-transparent text-white transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="sr-only">Toggle navigation</span>
            <span
              className={cn(
                'absolute left-1/2 top-1/2 h-0.5 w-6 origin-center -translate-x-1/2 rounded-full transition-all duration-200 ease-out',
                isMobileNavOpen
                  ? 'translate-y-0 rotate-45 bg-[#FF0000]'
                  : '-translate-y-[5px] bg-white',
              )}
            />
            <span
              className={cn(
                'absolute left-1/2 top-1/2 h-0.5 w-6 origin-center -translate-x-1/2 rounded-full transition-all duration-200 ease-out',
                isMobileNavOpen
                  ? 'translate-y-0 -rotate-45 bg-[#FF0000]'
                  : 'translate-y-[5px] bg-white',
              )}
            />
          </Button>
        ) : (
          <span className="inline-block w-10" aria-hidden="true" />
        )}

        <div className="flex flex-1 items-center justify-center">{logoSlot}</div>

        {bubbleItem ? (
          <Link
            href={bubbleItem.href}
            className={cn(bubbleNavClasses, 'px-8 py-2 text-[12px] tracking-[0.1em]')}
            onClick={onNavigate}
            {...(bubbleItem.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
          >
            <span className="relative z-10">{bubbleItem.label}</span>
          </Link>
        ) : (
          <span className="inline-block w-10" aria-hidden="true" />
        )}
      </div>

      {isMobileNavOpen && mobileItems.length > 0 ? (
        <div
          id="mobile-primary-navigation"
          className="mt-4 flex flex-col items-center gap-3 rounded-none border border-white/15 bg-black/90 px-6 py-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.35)] lg:hidden"
        >
          {mobileItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(mobileLinkClasses, item.isActive && mobileActiveClasses)}
              onClick={onNavigate}
              {...(item.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </>
  ),
)

HeaderMobile.displayName = 'HeaderMobile'
