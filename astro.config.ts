import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  site: "https://idiotatcoding.dev",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
