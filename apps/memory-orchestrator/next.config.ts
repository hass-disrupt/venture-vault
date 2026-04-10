import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["gray-matter", "glob"],
  },
};

export default nextConfig;
