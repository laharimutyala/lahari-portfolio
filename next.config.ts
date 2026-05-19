import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/lahari-portfolio',
  assetPrefix: '/lahari-portfolio/',
  trailingSlash: true,
};

export default nextConfig;
