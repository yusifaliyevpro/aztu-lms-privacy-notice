import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  experimental: {
    useTypeScriptCli: true,
    turbopackRustReactCompiler: true,
    agentUpgrade: "security",
  },
};

export default nextConfig;
