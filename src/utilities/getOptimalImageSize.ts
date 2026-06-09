import type { Media } from '@/payload-types'

/**
 * Standardized image size breakpoints
 * These must match the imageSizes configuration in src/collections/Media.ts
 */
export const IMAGE_SIZE_BREAKPOINTS = [
  { name: 'xs', width: 320 },
  { name: 'sm', width: 640 },
  { name: 'md', width: 1024 },
  { name: 'lg', width: 1920 },
] as const

export type ImageSizeName = (typeof IMAGE_SIZE_BREAKPOINTS)[number]['name']

// Type for accessing sizes safely - handles both old and new type definitions
type MediaSizes = Media['sizes']
type SizeData = { url?: string | null; width?: number | null; height?: number | null }

/**
 * Safely get size data from media.sizes using string key
 * This handles the transition period when types haven't been regenerated yet
 */
function getSizeData(sizes: MediaSizes | undefined, sizeName: string): SizeData | undefined {
  if (!sizes) return undefined
  // Use bracket notation with type assertion to handle dynamic keys
  return (sizes as Record<string, SizeData | undefined>)[sizeName]
}

/**
 * Get the optimal image URL based on target width and device pixel ratio
 * Finds the smallest size that's >= effectiveWidth, or falls back to original
 *
 * @param media - The Payload Media object
 * @param targetWidth - The target display width in CSS pixels
 * @param devicePixelRatio - Device pixel ratio (default: 1)
 * @returns The optimal image URL
 */
export function getOptimalImageUrl(
  media: Media,
  targetWidth: number,
  devicePixelRatio: number = 1,
): string {
  const effectiveWidth = targetWidth * devicePixelRatio

  // Find the smallest size that's >= effectiveWidth
  for (const size of IMAGE_SIZE_BREAKPOINTS) {
    const sizeData = getSizeData(media.sizes, size.name)
    if (size.width >= effectiveWidth && sizeData?.url) {
      return sizeData.url
    }
  }

  // Fallback to original
  return media.url || ''
}

/**
 * Get the optimal image size name based on target width
 *
 * @param targetWidth - The target display width in CSS pixels
 * @param devicePixelRatio - Device pixel ratio (default: 1)
 * @returns The optimal size name or 'original'
 */
export function getOptimalSizeName(
  targetWidth: number,
  devicePixelRatio: number = 1,
): ImageSizeName | 'original' {
  const effectiveWidth = targetWidth * devicePixelRatio

  for (const size of IMAGE_SIZE_BREAKPOINTS) {
    if (size.width >= effectiveWidth) {
      return size.name
    }
  }

  return 'original'
}

/**
 * Generate srcSet string from Media object for responsive images
 * Includes all available sizes plus the original
 *
 * @param media - The Payload Media object
 * @returns srcSet string for use in img or source elements
 */
export function generateSrcSet(media: Media): string {
  const srcSetParts: string[] = []

  // Add all size variants
  for (const size of IMAGE_SIZE_BREAKPOINTS) {
    const sizeData = getSizeData(media.sizes, size.name)
    if (sizeData?.url && sizeData.width) {
      srcSetParts.push(`${sizeData.url} ${sizeData.width}w`)
    }
  }

  // Add original as the largest option
  if (media.url && media.width) {
    srcSetParts.push(`${media.url} ${media.width}w`)
  }

  return srcSetParts.join(', ')
}

/**
 * Get all available image URLs from a Media object
 * Useful for preloading or debugging
 *
 * @param media - The Payload Media object
 * @returns Object with size names as keys and URLs as values
 */
export function getAllImageUrls(media: Media): Record<ImageSizeName | 'original', string | null> {
  return {
    xs: getSizeData(media.sizes, 'xs')?.url || null,
    sm: getSizeData(media.sizes, 'sm')?.url || null,
    md: getSizeData(media.sizes, 'md')?.url || null,
    lg: getSizeData(media.sizes, 'lg')?.url || null,
    original: media.url || null,
  }
}
