import type { NextConfig } from "next";

const config: NextConfig = {
  experimental: { agentFeedback: true },
  compiler: { styledComponents: true },
  turbopack: { root: process.cwd() },
  ...(process.env.GITHUB_PAGES === "true" && {
    output: "export",
    basePath: "/lacrei-saude",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default config;

