// @ts-check
import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";

import icon from "astro-icon";

import vercel from "@astrojs/vercel/static";

// https://astro.build/config
export default defineConfig({
  site: "https://josetano.dev",
  integrations: [tailwind(), react(), mdx(), icon()],
  output: "static", // unlike hybrid, does not publish the original photos with their GPS data
  prefetch: true,
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
});
