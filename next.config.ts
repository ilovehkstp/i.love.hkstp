import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  env: { NEXT_PUBLIC_COMMUNITY_LOCAL: process.env.NODE_ENV === "development" ? process.env.COMMUNITY_LOCAL : "" },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;

// Use a separate, local-only D1 database for the opt-in development server.
if (process.env.NODE_ENV === "development" && process.env.COMMUNITY_LOCAL === "1") {
  void import("@opennextjs/cloudflare").then(({ initOpenNextCloudflareForDev }) =>
    initOpenNextCloudflareForDev({ configPath: "wrangler.local.jsonc", remoteBindings: false })
  );
}
