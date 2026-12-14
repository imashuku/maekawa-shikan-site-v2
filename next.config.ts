import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Keep the Vercel build unchanged; serve original images on Workers.
  // Image optimization can be configured separately if needed.
  ...(process.env.CLOUDFLARE_BUILD === "1"
    ? { images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
