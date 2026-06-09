'use client'

import Script from 'next/script'

const GOOGLE_ADS_ID = 'AW-16978528601'
const CONVERSION_ID = 'AW-16978528601/MyZJCMqG5N8bENmS_58_'

export const GoogleAds = () => {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
    </>
  )
}

/**
 * Reports a Google Ads conversion event
 * Call this function on successful form submissions
 */
export const gtagReportConversion = (url?: string): boolean => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    // gtag not loaded, proceed with navigation if url provided
    if (url) {
      window.location.href = url
    }
    return false
  }

  const callback = () => {
    if (typeof url !== 'undefined') {
      window.location.href = url
    }
  }

  window.gtag('event', 'conversion', {
    send_to: CONVERSION_ID,
    value: 1.0,
    currency: 'USD',
    event_callback: callback,
  })

  return true
}

// Type declaration for gtag on window
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}
