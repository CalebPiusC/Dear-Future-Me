import type { NextConfig } from "next";
import { getGlobalSecurityHeaders, getPrivateRouteSecurityHeaders } from "./src/lib/security/headers";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: getGlobalSecurityHeaders(),
      },
      {
        source: "/l",
        headers: getPrivateRouteSecurityHeaders(),
      },
      {
        source: "/l/:path*",
        headers: getPrivateRouteSecurityHeaders(),
      },
    ];
  },
};

export default nextConfig;
