import { headers } from 'next/headers'

async function getBaseUrlFromRequest(): Promise<string> {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const proto = h.get('x-forwarded-proto') ?? 'https'

  if (host) return `${proto}://${host}`
  return process.env.NEXT_PUBLIC_SERVER_URL ||'https://spaceProject.vercel.app/' || 'http://localhost:3000'
}

export async function GET() {
  const baseUrl = await getBaseUrlFromRequest()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/pages-sitemap.xml</loc>
  </sitemap>
</sitemapindex>`

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}

