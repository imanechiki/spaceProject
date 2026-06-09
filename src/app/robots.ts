import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'

async function getBaseUrlFromRequest(): Promise<string> {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const proto = h.get('x-forwarded-proto') ?? 'https'

  if (host) return `${proto}://${host}`
  return process.env.NEXT_PUBLIC_SERVER_URL ||'https://spaceProject.vercel.app/' || 'http://localhost:3000'
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const baseUrl = await getBaseUrlFromRequest()

  return {
    rules: [
      {
        userAgent: '*',
        disallow: ['/admin'],
      },
    ],
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/pages-sitemap.xml`],
  }
}
