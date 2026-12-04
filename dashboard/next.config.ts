import type { NextConfig } from "next";

// Every /api request is forwarded to the FastAPI backend, so frontend code
// only uses relative URLs. Change BACKEND_URL if the backend runs elsewhere.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
