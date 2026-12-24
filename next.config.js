/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Fitprint',
  trailingSlash: true,
  images: { unoptimized: true }
}
module.exports = nextConfig
