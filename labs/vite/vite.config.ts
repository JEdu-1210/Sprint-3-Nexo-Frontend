import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  root: "labs/vite",
  envDir: "../..",
  plugins: [react()],
  resolve: {
    alias: {
      "@dominio": fileURLToPath(
        new URL("../../packages/dominio", import.meta.url),
      ),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "../../dist",
    emptyOutDir: true,
  },
});
