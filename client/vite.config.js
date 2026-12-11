import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const hasLogoWebp = fs.existsSync(path.resolve(__dirname, "public/logo.webp"));

export default defineConfig({
  plugins: [react()],
  define: {
    __HAS_LOGO_WEBP__: JSON.stringify(hasLogoWebp),
  },
  build: {
    sourcemap: false,
  },
  server: {
    port: 5173,
  },
});
