/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/blog/best-google-scholar-alternatives-2026',
        destination: '/blog/best-google-scholar-alternatives',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
