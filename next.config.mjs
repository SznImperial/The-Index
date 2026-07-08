/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/charts/music',
        permanent: false, // keep false for now as per user request
      },
    ]
  },
};
export default nextConfig;
