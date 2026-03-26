import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/pos",
  allowedDevOrigins: ["nonenteric-nylah-splanchnic.ngrok-free.dev"],
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://backend:8080/api/:path*", // Proxy to Backend in Docker
      },
    ];
  },
};

export default nextConfig;
