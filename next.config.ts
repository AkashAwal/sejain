import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel's free plan allows 5,000 image transformations a month for the whole account, and every width/format of every
  // next/image counts. Serving images as they are uses none, so this keeps the quota from filling up.
  images: { unoptimized: true },
  turbopack: {
    root: __dirname,
  },
  devIndicators: false,
};

export default nextConfig;
