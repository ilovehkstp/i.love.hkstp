import type { NextConfig } from "next";

// Public browser identifiers for automatic production deploys on Cloudflare.
const productionBuild = process.env.WORKERS_CI === "1" && process.env.WORKERS_CI_BRANCH === "main";

const nextConfig: NextConfig = {
  devIndicators: false,
  env: {
    NEXT_PUBLIC_COMMUNITY_LOCAL: process.env.NODE_ENV === "development" ? process.env.COMMUNITY_LOCAL : "",
    ...(productionBuild && {
      NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "pk_live_Y2xlcmsuaS5sb3ZlLmhrc3RwLnVzJA",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAHMPxXjRZeiCCFfk",
    }),
  },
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
