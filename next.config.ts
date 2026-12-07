import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: "/blog/winter-gourmet-reward-2025",
        destination: "/blog/winter-gourmet-reward-2026",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
