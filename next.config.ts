import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Ship the SQLite database inside the serverless bundle so
  // src/lib/db.ts can copy it to /tmp on Vercel cold starts.
  outputFileTracingIncludes: {
    "/api/events": ["./db/custom.db"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
