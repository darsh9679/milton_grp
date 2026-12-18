import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/Satara",
        destination: "https://hingani-nu.vercel.app/"
      },
      {
        source: "/Satara/assets/:path*",
        destination: "https://hingani-nu.vercel.app/assets/:path*"
      }
    ];
  },
  turbopack: {
    root: process.cwd()
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
