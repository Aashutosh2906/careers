import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Two pages: the Stage (index.html, on the projector) and Notes (notes.html, on the laptop).
// The built site lives at thinkhumanly.app/careers, so production builds use the base "/careers/".
// `npm run preview` serves the build at /careers/ too. `npm run dev` stays at "/". `npm run build:netlify` builds for a site root instead (base "/").
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/careers/" : "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        stage: "index.html",
        notes: "notes.html",
      },
    },
  },
}));
