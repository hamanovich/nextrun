import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [
    ".agents/hooks/agent-project-hook.mjs",
    ".agents/hooks/edit-paths.mjs",
    "src/components/ui/**",
    "src/db/index.bot.ts",
    "src/lib/credits.ts",
  ],
  ignoreBinaries: ["stripe"],
  ignoreDependencies: ["@hookform/resolvers"],
};

export default config;
