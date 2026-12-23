/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["randomuser.me", "images.unsplash.com"],
  },
  // One address for search engines: send www.roaringbrookfl.com to roaringbrookfl.com.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.roaringbrookfl.com" }],
        destination: "https://roaringbrookfl.com/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
