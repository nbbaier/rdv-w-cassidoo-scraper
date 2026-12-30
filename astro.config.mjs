// @ts-check

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  site: "https://cassidoo-interview-archive.nico-baier.workers.dev",
  vite: { plugins: [tailwindcss()] },
});
