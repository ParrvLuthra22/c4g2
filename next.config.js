/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  // Prisma needs this for serverless deployments
  serverExternalPackages: ['@prisma/client', 'prisma'],
}

module.exports = nextConfig
