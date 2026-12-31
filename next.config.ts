import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/orbit.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;

