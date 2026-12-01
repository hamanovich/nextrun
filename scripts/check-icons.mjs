import { checkIcons } from "./lib/icon-check.mjs";

await checkIcons({ pagePath: "/", manifestPath: "/manifest.json" }).catch(
  (error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  },
);
