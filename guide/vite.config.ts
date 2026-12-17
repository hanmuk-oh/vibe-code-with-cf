import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The guide renders the Markdown in ../docs, so the dev server may read the parent folder.
export default defineConfig({
  plugins: [react()],
  server: { fs: { allow: [".."] } },
});
