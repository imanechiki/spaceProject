import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { headers } from 'next/headers'
import { getServerSideURL } from '@/utilities/getURL'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const sitemap = results.docs
      ? results.docs
          .filter((page) => Boolean(page?.slug))
          .map((page) => {
            return {
              slug: page?.slug,
              lastmod: page.updatedAt || dateFallback,
            }
          })
      : []

    return [...sitemap]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const proto = h.get('x-forwarded-proto') ?? 'https'
  const baseUrl = host ? `${proto}://${host}` : getServerSideURL()

  const entries = await getPagesSitemap()
  const sitemap = entries.map((entry) => {
    const loc = entry.slug === 'home' ? `${baseUrl}/` : `${baseUrl}/${entry.slug}`
    return { loc, lastmod: entry.lastmod }
  })

  return getServerSideSitemap(sitemap)
}
