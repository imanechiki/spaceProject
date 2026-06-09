import { withPayload } from '@payloadcms/next/withPayload'
import bundleAnalyzer from '@next/bundle-analyzer'

import redirects from './redirects.js'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './lib/blob-loader.js',
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        }
      }),
      {
        hostname: '*.public.blob.vercel-storage.com',
        protocol: 'https',
      },
    ],
    // Add mid-range widths so Next/Image doesn't jump to a much larger candidate
    // for common desktop viewports (e.g. ~1410px LCP hero image).
    deviceSizes: [320, 420, 640, 750, 828, 1080, 1200, 1410, 1440, 1536, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
  },
  reactStrictMode: true,
  redirects,
  // Optimize bundle size
  experimental: {
    // Explicitly disable the React Compiler
    reactCompiler: false,
    optimizeCss: true,
    optimizePackageImports: [
      'react',
      'react-dom',
      'lucide-react',
      '@radix-ui/react-accordion',
      '@radix-ui/react-checkbox',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-label',
      '@radix-ui/react-popover',
      '@radix-ui/react-radio-group',
      '@radix-ui/react-select',
      '@radix-ui/react-slot',
      'framer-motion',
      'embla-carousel-react',
      'embla-carousel-autoplay',
      'date-fns',
      'react-hook-form',
      'react-day-picker',
    ],
   
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  compress: true,
  poweredByHeader: false,
  webpack: (config, { isServer }) => {
    // Optimize client-side bundles
    if (!isServer) {
      // Mark Node.js built-ins as externals for client bundles
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        net: false,
        tls: false,
        crypto: false,
      }
    }
    return config
  },
}

export default withPayload(withBundleAnalyzer(nextConfig), { devBundleServerPackages: false })
