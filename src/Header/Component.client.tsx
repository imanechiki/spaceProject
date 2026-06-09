'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

import { Media } from '@/components/Media'
import type { Header as HeaderType } from '@/payload-types'
import { cn } from '@/utilities/ui'

import { HeaderMobile } from './MobileNav'
import { HeaderNav, StructuredNavItem } from './Nav'

type HeaderNavItem = NonNullable<HeaderType['navItems']>[number]

type HeaderClientProps = {
  headerData: Partial<HeaderType> | null
}

const normalizePath = (value: string) => {
  if (!value) return '/'

  const [pathWithoutHash = ''] = value.split('#')
  const [pathWithoutQuery = ''] = pathWithoutHash.split('?')
  if (!pathWithoutQuery) return '/'

  if (pathWithoutQuery === '/') return '/'

  return pathWithoutQuery.endsWith('/') ? pathWithoutQuery.slice(0, -1) : pathWithoutQuery
}

const isInternalHref = (href: string) => href.startsWith('/')

const isPathActive = (currentPath: string, itemHref: string) => {
  const current = normalizePath(currentPath)
  const target = normalizePath(itemHref)

  if (target === '/') {
    return current === '/'
  }

  return current === target || current.startsWith(`${target}/`)
}

const resolveHref = (link?: HeaderNavItem['link']) => {
  if (!link) return null

  if (link.type === 'reference') {
    const reference = link.reference

    if (
      reference &&
      typeof reference.value === 'object' &&
      reference.value !== null &&
      'slug' in reference.value &&
      reference.value.slug
    ) {
      const slug = reference.value.slug as string
      const base = reference.relationTo !== 'pages' ? `/${reference.relationTo}` : ''

      return `${base}/${slug}`
    }

    return null
  }

  return link.url ?? null
}

export function HeaderClient({ headerData }: HeaderClientProps) {
  const pathname = usePathname()
  const [isMobileNavOpen, setIsMobileNavOpen] = React.useState(false)
  const [isVisible, setIsVisible] = React.useState(true)
  const [isBlurActive, setIsBlurActive] = React.useState(false)
  const lastScrollY = React.useRef(0)

  React.useEffect(() => {
    let ticking = false

    const initialScrollY = window.scrollY
    lastScrollY.current = initialScrollY
    setIsBlurActive(initialScrollY > 0)

    const handleScroll = () => {
      const current = window.scrollY
      if (ticking) return
      ticking = true

      window.requestAnimationFrame(() => {
        const previous = lastScrollY.current
        const threshold = 80
        setIsBlurActive((prev) => {
          const shouldBlur = current > 0
          return prev !== shouldBlur ? shouldBlur : prev
        })

        if (Math.abs(current - previous) >= 4) {
          let nextVisible = true

          if (current <= threshold) {
            nextVisible = true
          } else if (current > previous) {
            nextVisible = false
          } else {
            nextVisible = true
          }

          setIsVisible((prev) => (prev !== nextVisible ? nextVisible : prev))
          lastScrollY.current = current
        }

        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  React.useEffect(() => {
    if (!isMobileNavOpen) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isMobileNavOpen])

  React.useEffect(() => {
    setIsMobileNavOpen(false)
  }, [pathname])

  const { bubbleItem, standardItems } = React.useMemo(() => {
    const rawItems = Array.isArray(headerData?.navItems) ? headerData?.navItems : []
    const prepared: StructuredNavItem[] = []
    let bubble: StructuredNavItem | undefined

    rawItems.forEach((item, index) => {
      if (!item || !item.link) return

      const label = item.link.label?.trim()
      if (!label) return

      const href = resolveHref(item.link)
      if (!href) return

      const isActive = isInternalHref(href) && pathname ? isPathActive(pathname, href) : false

      const navItem: StructuredNavItem = {
        id: item.id || `${index}-${label}`,
        label,
        href,
        newTab: item.link.newTab,
        isActive,
      }

      if (item.isBubble && !bubble) {
        bubble = navItem
      } else {
        prepared.push(navItem)
      }
    })

    return {
      bubbleItem: bubble,
      standardItems: prepared,
    }
  }, [headerData?.navItems, pathname])

  const midpoint = React.useMemo(() => Math.ceil(standardItems.length / 2), [standardItems.length])
  const leftItems = React.useMemo(() => standardItems.slice(0, midpoint), [standardItems, midpoint])
  const rightItems = React.useMemo(() => standardItems.slice(midpoint), [standardItems, midpoint])
  const mobileItems = React.useMemo(
    () => [...standardItems, ...(bubbleItem ? [bubbleItem] : [])],
    [standardItems, bubbleItem],
  )

  const handleNavigate = React.useCallback(() => {
    setIsMobileNavOpen(false)
  }, [])

  const toggleMobileNav = React.useCallback(() => {
    setIsMobileNavOpen((prev) => !prev)
  }, [])

  const logo = headerData?.logo
  const logoLinkHref = resolveHref(headerData?.link) || '/'

  const logoNode = React.useMemo(() => {
    const hasMedia = logo && typeof logo === 'object'

    return (
      <Link href={logoLinkHref} className="inline-flex items-center justify-center">
        {hasMedia ? (
          <Media
            resource={logo}
            htmlElement={null}
            pictureClassName="flex h-14 lg:h-24 w-auto items-center justify-center"
            imgClassName="h-14 lg:h-24 w-auto object-contain"
            size="200px"
            priority={true}
            quality={100}
            loading="eager"
          />
        ) : (
          <span className="text-white">
            spaceProject
          </span>
        )}
      </Link>
    )
  }, [logo, logoLinkHref])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-transform duration-300 will-change-transform transform-gpu',
        isVisible ? 'translate-y-0' : '-translate-y-full',
        isBlurActive && 'backdrop-blur-lg',
      )}
    >
      <div className="flex w-full flex-col px-4 py-3 sm:px-6 lg:px-10">
        <HeaderMobile
          bubbleItem={bubbleItem}
          hasNavItems={mobileItems.length > 0}
          isMobileNavOpen={isMobileNavOpen}
          logoSlot={logoNode}
          mobileItems={mobileItems}
          onNavigate={handleNavigate}
          onToggle={toggleMobileNav}
        />

        <HeaderNav
          bubbleItem={bubbleItem}
          leftItems={leftItems}
          logoSlot={logoNode}
          onNavigate={handleNavigate}
          rightItems={rightItems}
        />
      </div>
    </header>
  )
}
