// @ts-check
import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";

import cloudflare from "@astrojs/cloudflare";
import remarkMermaidMotion from "@dierkens.dev/mermaid-motion/remark";
import { remarkReadingTime } from "./astro-plugins/remark-reading-time.mjs";

// https://astro.build/config

export default defineConfig({
  site: "https://dierkens.dev",
  integrations: [mdx(), tailwind()],
  output: "server",
  adapter: cloudflare(),
  markdown: {
    remarkPlugins: [
      remarkReadingTime,
      [
        remarkMermaidMotion,
        {
          mode: "scroll",
          mermaidConfig: { theme: "base" },
        },
      ],
    ],
  },
});
