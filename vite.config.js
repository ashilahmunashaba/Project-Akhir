import { defineConfig } from "vite";

// Port 5174 sengaja berbeda dari project lain (5173) supaya bisa jalan bersamaan.
export default defineConfig({
  server: { host: "127.0.0.1", port: 5174, strictPort: true },
  preview: { host: "127.0.0.1", port: 4174, strictPort: true },
});
