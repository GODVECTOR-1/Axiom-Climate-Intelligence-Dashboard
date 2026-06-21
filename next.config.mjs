/** @type {import('next').NextConfig} */

const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://*.supabase.co https://*.cartocdn.com https://tile.openstreetmap.org",
  "connect-src 'self' https://*.supabase.co https://generativelanguage.googleapis.com",
  "frame-ancestors 'none'",
].join('; ')

const nextConfig = {
  typescript: {
    ignoreBuildErrors: false, // Enable type checking in prod
  },
  images: {
    unoptimized: false,
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'unpkg.com' },
      { protocol: 'https', hostname: 'tile.openstreetmap.org' },
      { protocol: 'https', hostname: '**.cartocdn.com' },
      { protocol: 'https', hostname: 'basemaps.cartocdn.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Content-Security-Policy', value: cspHeader },
        ],
      },
      {
        source: '/api/:path*',
        headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/tiles/:path*',
        destination: 'https://basemaps.cartocdn.com/dark_all/:path*',
      },
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'chart.js'],
  },
  // Next.js 16 uses Turbopack by default.
  turbopack: {},
}

export default nextConfig
