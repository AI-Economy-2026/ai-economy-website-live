import type { NextConfig } from "next";

const toolkitProxyUrl = "https://toolkit.rankco.ai";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Unlisted client survey (noindex, not in sitemap or nav)
      {
        source: "/survey/hwp-brand",
        destination: "/survey/hwp-brand.html",
      },
      {
        source: "/toolkit",
        destination: `${toolkitProxyUrl}/`,
      },
      {
        source: "/toolkit/:path*",
        destination: `${toolkitProxyUrl}/:path*`,
      },
      // Static assets and routes served by the toolkit app at their absolute paths
      {
        source: "/assets/:path*",
        destination: `${toolkitProxyUrl}/assets/:path*`,
      },
      {
        source: "/dashboard",
        destination: `${toolkitProxyUrl}/dashboard`,
      },
      {
        source: "/dashboard/:path*",
        destination: `${toolkitProxyUrl}/dashboard/:path*`,
      },
    ];
  },
};

export default nextConfig;
