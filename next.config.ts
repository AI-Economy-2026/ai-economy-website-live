import type { NextConfig } from "next";

const toolkitProxyUrl = "https://toolkit.rankco.ai";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/s/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/s/3zck5vjpn2sv", destination: "/s/3zck5vjpn2sv.html" },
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
