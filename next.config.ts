import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Branches page was removed; keep old links working.
  async redirects() {
    return [{ source: "/branches", destination: "/contact", permanent: true }];
  },
  images: {
    // Keep resized photos for a month instead of redoing them every few hours.
    minimumCacheTTL: 2678400,
    formats: ["image/webp", "image/avif"],
    qualities: [75, 80, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;