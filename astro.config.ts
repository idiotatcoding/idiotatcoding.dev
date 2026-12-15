import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeInlineFootnotes from "./src/utils/rehype-inline-footnotes";

export default defineConfig({
  output: "static",
  site: "https://idiotatcoding.dev",
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [rehypeInlineFootnotes],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
