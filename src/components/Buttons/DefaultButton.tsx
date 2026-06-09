import Link from 'next/link'
import type { MouseEventHandler, ReactNode } from 'react'
import { cn } from '@/utilities/ui'
import { Button } from '../ui/button'
import type { CMSLinkType } from '@/components/Link'
import type { Page, Post } from '@/payload-types'
import { ArrowUpRight } from 'lucide-react'

interface DefaultButtonProps {
  children?: ReactNode
  className?: string
  disabled?: boolean
  link?: CMSLinkType
  href?: string
  id?: string
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary'
  showArrow?: boolean
}

const baseButtonClasses =
  'rounded-full group/btn relative inline-flex items-center justify-center overflow-hidden px-4 py-2 text-base lg:text-lg font-normal transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-60 shadow-[0_12px_24px_rgba(0,0,0,0.05)] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:transition-all before:duration-500 before:ease-out before:content-[\'\'] before:z-0 hover:before:w-full before:rounded-full'

const variantClasses = {
  primary:
    'border border-background bg-background text-foreground hover:text-background before:bg-foreground',
  secondary:
    'border border-foreground bg-foreground text-background hover:text-foreground before:bg-background',
}

const DefaultButton = ({
  children,
  className,
  disabled = false,
  link,
  href,
  id = '',
  onClick,
  type = 'button',
  variant = 'primary',
  showArrow = true,
}: DefaultButtonProps) => {
  const classes = cn(
    baseButtonClasses,
    variantClasses[variant],
    href && disabled ? 'pointer-events-none opacity-60' : null,
    className,
  )

  const resolvedHref = (() => {
    if (link) {
      const isRef = link.type === 'reference'
      const value = link.reference?.value as Page | Post | string | number | undefined
      if (isRef && value && typeof value === 'object' && 'slug' in (value as Page | Post)) {
        const base = link.reference?.relationTo !== 'pages' ? `/${link.reference?.relationTo}` : ''
        return `${base}/${(value as Page | Post).slug}`
      }
      return link.url ?? undefined
    }
    return href
  })()

  const resolvedLabel = children ?? link?.label ?? undefined
  const newTabProps = link?.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  const iconClasses =
    variant === 'primary'
      ? 'bg-foreground text-background group-hover/btn:bg-background group-hover/btn:text-foreground'
      : 'bg-background text-foreground group-hover/btn:bg-foreground group-hover/btn:text-background'

  const renderContent = (
    <span className={cn('relative z-10 flex items-center', showArrow && 'gap-3')}>
      <span className="relative z-10 transition-colors duration-300">{resolvedLabel}</span>
      {showArrow && (
        <span
          className={cn(
            'relative z-10 flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-300',
            iconClasses,
          )}
        >
          <ArrowUpRight className="w-5 h-5" />
        </span>
      )}
    </span>
  )

  if (resolvedHref) {
    return (
      <Link
        id={id}
        href={resolvedHref}
        className={classes}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={onClick}
        {...newTabProps}
      >
        {renderContent}
      </Link>
    )
  }

  return (
    <Button id={id} className={classes} onClick={onClick} type={type} disabled={disabled}>
      {renderContent}
    </Button>
  )
}

export default DefaultButton
