import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["nonenteric-nylah-splanchnic.ngrok-free.dev"],
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8080/api/:path*", // Proxy to Backend
      },
    ];
  },
};

export default nextConfig;
