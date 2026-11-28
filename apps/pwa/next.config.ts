import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    // The launch gate is a deployment-time publication decision. Snapshot the
    // exact build value so dynamic routes cannot diverge when the variable is
    // absent from the runtime environment of a prebuilt deployment.
    SINALIZA_EXPLORE_LAUNCHED:
      process.env.SINALIZA_EXPLORE_LAUNCHED === "true" ? "true" : "false",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "**/globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
