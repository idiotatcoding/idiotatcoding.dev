import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeInlineFootnotes from "./src/utils/rehype-inline-footnotes";

export default defineConfig({
  output: "static",
  site: "https://idiotatcoding.dev",
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeInlineFootnotes],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
