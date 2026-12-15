import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeInlineFootnotes from "./src/utils/rehype-inline-footnotes";
import rehypeResponsiveTables from "./src/utils/rehype-responsive-tables";

export default defineConfig({
  output: "static",
  site: "https://idiotatcoding.dev",
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeInlineFootnotes, rehypeResponsiveTables],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
