/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for free hosting (Vercel, Cloudflare Pages, Netlify)
  output: 'export',
  
  // Optimize images for static export
  images: {
    unoptimized: true,
  },
  
  // SEO-friendly URLs with trailing slashes
  trailingSlash: true,
  
  // Strict mode for better React practices
  reactStrictMode: true,
  
  // Disable powered-by header for cleaner responses
  poweredByHeader: false,
  
  // Compression for faster loading
  compress: true,
}

module.exports = nextConfig

