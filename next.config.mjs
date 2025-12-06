/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Allow fetching from backend API
  async rewrites() {
    return []
  },
}

export default nextConfig
