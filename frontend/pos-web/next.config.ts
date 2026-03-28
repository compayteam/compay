import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/pos",
  allowedDevOrigins: ["teri-pronunciative-moises.ngrok-free.dev"],
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8080/api/:path*", // Proxy to Backend in Docker
      },
    ];
  },
};

export default nextConfig;
