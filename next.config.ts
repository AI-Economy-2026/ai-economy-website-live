import type { NextConfig } from "next";

const toolkitProxyUrl = "https://toolkit.rankco.ai";

const nextConfig: NextConfig = {
  // Trailing slashes are handled in middleware so old Balmer URLs redirect in one hop.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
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
