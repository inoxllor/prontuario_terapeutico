import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// A v2 é compilada para /v2/ e publicada ao lado da v1 (ver ARCHITECTURE.md). Caminhos relativos para o GitHub Pages.
export default defineConfig({
  root: "app",
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "../v2", emptyOutDir: true, sourcemap: true },
  server: { port: 5173 },
});
