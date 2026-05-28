/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'emergencysavingscalculator.com' }],
        destination: 'https://www.emergencysavingscalculator.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig