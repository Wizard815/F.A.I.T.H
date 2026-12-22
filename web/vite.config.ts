import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// In development the server runs on 8097; Vite proxies the API to it.
// The family app at / is the desktop app's page (desktop/src/renderer) with a browser bridge.
// dedupe: React and the icons come from this workspace even when desktop/node_modules exists.
const here = (p: string) => resolve(import.meta.dirname, p);
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@web": here("src"), "@desktop": here("../desktop/src") },
    dedupe: ["react", "react-dom", "lucide-react"],
  },
  server: { port: 5173, proxy: { "/api": "http://localhost:8097", "/v1": "http://localhost:8097" } },
  build: { outDir: "dist", sourcemap: true },
});
