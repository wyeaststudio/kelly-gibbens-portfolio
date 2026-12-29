import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { validatePublishedPortfolio } from "./lib/validatePortfolio";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) {
    validatePublishedPortfolio(process.env.PORTFOLIO_LAUNCH_CHECK === "1");
  }

  return nextConfig;
}
