const dev = process.env.NODE_ENV !== 'production'

const csp = [
  "default-src 'self'",
  // Sayfalar statik üretildiği için Next.js'in satır içi betikleri 'unsafe-inline' ister.
  `script-src 'self' 'unsafe-inline' https://w.behold.so${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: https:",
  `connect-src 'self' https://*.behold.so${dev ? ' ws:' : ''}`,
  // YouTube videosu ve Cal.com randevu takvimi
  "frame-src 'self' https://www.youtube-nocookie.com https://cal.com https://app.cal.com https://*.stripe.com",
  "media-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://cal.com" "https://app.cal.com")' },
      ],
    }]
  },
}
