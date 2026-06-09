'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

export const GoogleTagManager = ({ gtmId }: { gtmId: string }) => {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    // Use requestIdleCallback to defer GTM until browser is idle
    const loadGTM = () => {
      setShouldLoad(true)
    }

    // Check if requestIdleCallback is supported
    if ('requestIdleCallback' in window) {
      const idleCallbackId = requestIdleCallback(
        () => {
          loadGTM()
        },
        { timeout: 5000 } // Fallback after 5s
      )

      return () => {
        cancelIdleCallback(idleCallbackId)
      }
    } else {
      // Fallback for browsers without requestIdleCallback
      const timer = setTimeout(loadGTM, 3000)
      return () => clearTimeout(timer)
    }
  }, [])

  if (!shouldLoad) return null

  return (
    <Script id="gtm-script" strategy="lazyOnload">
      {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${gtmId}');
      `}
    </Script>
  )
}
