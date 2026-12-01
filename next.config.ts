import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services/ceiling-and-wall-systems",
        destination: "/services/interior-finishing",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
