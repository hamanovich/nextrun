import { checkOg } from "../.agents/scripts/og-check.mjs";

await checkOg({
  canonicalOrigin: "https://nextrun.hamanovich.com",
  routes: {
    "/": "/opengraph-image",
    "/about": "/about/opengraph-image",
    "/docs": "/docs/opengraph-image",
    "/pricing": "/pricing/opengraph-image",
  },
}).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
