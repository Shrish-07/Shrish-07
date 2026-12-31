import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/projects/mcp-agent", destination: "/projects/mcp-trading-agent", permanent: true },
      { source: "/projects/courtlistener-pr", destination: "/projects/courtlistener", permanent: true },
    ];
  },
};

export default nextConfig;
