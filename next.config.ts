import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 88] },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
