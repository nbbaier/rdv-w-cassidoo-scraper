// @ts-check

import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import icon from "astro-icon";
import { stripLeadIn } from "./src/lib/strip-lead-in.ts";

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  // Question pages drop the heading and lead-in every stored body opens with.
  markdown: { processor: satteri({ mdastPlugins: [stripLeadIn] }) },
  site: "https://cassidoo-interview-archive.nico-baier.workers.dev",
  vite: { plugins: [tailwindcss()] },
});
