import type { Metadata } from 'next'
import React from 'react'
import { Footer } from '@/Footer/Component.server'
import { Header } from '@/Header/Component'
import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { headers } from 'next/headers'
import { StructuredData } from '@/components/Analytics/StructuredData'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const proto = h.get('x-forwarded-proto') ?? 'https'
  const siteUrl = host ? `${proto}://${host}` : getServerSideURL()

  return (
    <html lang="en" suppressHydrationWarning data-theme="light">
      <head>
        <link href="/favicon.ico" rel="icon" type="image/x-icon" />
        <link rel="dns-prefetch" href="https://snap.licdn.com" />
        <link
          rel="preload"
          href="/fonts/Satoshi-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Satoshi-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Satoshi-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Google Tag Manager - Loaded on interaction to reduce unused JavaScript */}
        {/* <GoogleTagManager gtmId="GTM-WLSNP8D" /> */}
        {/* Google Ads (gtag.js) */}
        {/* <GoogleAds /> */}
        {/* Meta Pixel - Loaded on interaction to reduce unused JavaScript */}
        {/* <MetaPixel /> */}
        <StructuredData siteUrl={siteUrl} />
      </head>
      <body className="relative overflow-x-hidden">
        {/* Google Tag Manager (noscript) */}
        {/* <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WLSNP8D" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
          }}
        /> */}
        {/* Meta Pixel (noscript) - Pixel 1 */}
        {/* <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1136590707000643&ev=PageView&noscript=1"
            alt=""
          />
        </noscript> */}
        {/* Meta Pixel (noscript) - Pixel 2 */}
        {/* <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=793384543022471&ev=PageView&noscript=1"
            alt=""
          />
        </noscript> */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}


