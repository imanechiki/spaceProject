'use client'

import type { StaticImageData } from 'next/image'
import type { Media } from '@/payload-types'

import { cn } from '@/utilities/ui'
import NextImage from 'next/image'
import React from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'
import { IMAGE_SIZE_BREAKPOINTS } from '@/utilities/getOptimalImageSize'

// Type for accessing sizes safely - handles both old and new type definitions
type MediaSizes = Media['sizes']
type SizeData = { url?: string | null; width?: number | null; height?: number | null }

/**
 * Safely get size data from media.sizes using string key
 * This handles the transition period when types haven't been regenerated yet
 */
function getSizeData(sizes: MediaSizes | undefined, sizeName: string): SizeData | undefined {
  if (!sizes) return undefined
  return (sizes as Record<string, SizeData | undefined>)[sizeName]
}

// A base64 encoded image to use as a placeholder while the image is loading
const placeholderBlur =
  'data:image/png;base64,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'

/**
 * Result from getOptimalImageData containing URL and dimensions
 */
type OptimalImageData = {
  url: string
  width: number | undefined
  height: number | undefined
}

/**
 * Get the optimal image data (URL and dimensions) based on the sizes prop hint
 * Parses the sizes prop to determine the default display width
 * and selects the smallest image size that covers it
 *
 * The sizes attribute format is: "(media-query) size, (media-query) size, default-size"
 * We extract the last pixel value as the default display size.
 *
 * Examples:
 * - "(max-width: 640px) 50vw, 320px" -> default is 320px
 * - "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" -> default is 400px
 * - "200px" -> default is 200px
 */
function getOptimalImageData(
  media: Media,
  sizesHint: string | undefined,
  cacheTag?: string | null,
): OptimalImageData {
  let targetWidth = 1920 // Default to lg size if no hint provided

  if (sizesHint) {
    // The sizes attribute ends with a default size (no media query)
    // Split by comma and get the last segment
    const segments = sizesHint.split(',').map((s) => s.trim())
    const defaultSegment = segments[segments.length - 1]

    // Extract pixel value from the default segment
    // e.g., "320px" -> 320, "400px" -> 400
    if (defaultSegment) {
      const pxMatch = defaultSegment.match(/(\d+)px/)
      if (pxMatch && pxMatch[1]) {
        targetWidth = parseInt(pxMatch[1], 10)
      }
    }
  }

  // Find the smallest size that's >= targetWidth
  for (const size of IMAGE_SIZE_BREAKPOINTS) {
    const sizeData = getSizeData(media.sizes, size.name)
    if (size.width >= targetWidth && sizeData?.url) {
      return {
        url: getMediaUrl(sizeData.url, cacheTag),
        width: sizeData.width ?? undefined,
        height: sizeData.height ?? undefined,
      }
    }
  }

  // Fallback to original
  return {
    url: getMediaUrl(media.url, cacheTag),
    width: media.width ?? undefined,
    height: media.height ?? undefined,
  }
}

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    pictureClassName,
    imgClassName,
    priority,
    quality: qualityFromProps,
    resource,
    size: sizeFromProps,
    src: srcFromProps,
    loading: loadingFromProps,
  } = props

  let width: number | undefined
  let height: number | undefined
  let alt = altFromProps
  let src: StaticImageData | string = srcFromProps || ''

  if (!src && resource && typeof resource === 'object') {
    alt = resource.alt || ''

    const cacheTag = resource.updatedAt

    // Select the optimal image size based on the sizes prop hint
    // This ensures we load an appropriately sized image for the expected display size
    // and use matching dimensions to prevent distortion
    const optimalImage = getOptimalImageData(resource, sizeFromProps, cacheTag)
    src = optimalImage.url
    width = optimalImage.width
    height = optimalImage.height
  }

  const loading = loadingFromProps || (!priority ? 'lazy' : undefined)

  // Generate sizes attribute for browser to select optimal image
  // If sizeFromProps is provided, use it; otherwise generate from actual image breakpoints
  // IMPORTANT: sizes must be ordered from smallest to largest (most specific to least specific)
  // because the browser uses the first matching media query
  // We use the actual IMAGE_SIZE_BREAKPOINTS (320, 640, 1024, 1920) to match available images
  const largestBreakpoint = IMAGE_SIZE_BREAKPOINTS[IMAGE_SIZE_BREAKPOINTS.length - 1]
  const sizes = sizeFromProps
    ? sizeFromProps
    : IMAGE_SIZE_BREAKPOINTS.map(({ width }) => `(max-width: ${width}px) ${width}px`).join(', ') +
        `, ${largestBreakpoint?.width ?? 1920}px`

  return (
    <picture className={cn(pictureClassName)}>
      <NextImage
        alt={alt || 'car image'}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        placeholder="blur"
        blurDataURL={placeholderBlur}
        priority={priority}
        quality={qualityFromProps ?? 85}
        loading={loading}
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        src={src}
        width={!fill ? width : undefined}
      />
    </picture>
  )
}
