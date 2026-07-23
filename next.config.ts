import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images1.cmp.optimizely.com" },
      { protocol: "https", hostname: "images2.cmp.optimizely.com" },
      { protocol: "https", hostname: "images3.cmp.optimizely.com" },
      { protocol: "https", hostname: "images4.cmp.optimizely.com" },
    ],
  },
};

export default nextConfig;
