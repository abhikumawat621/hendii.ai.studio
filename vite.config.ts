import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    // The hosted preview proxies HTTP but does not expose Vite's HMR WebSocket.
    // Disable the client connection there to avoid repeated closed-socket errors.
    hmr: false,
  },
});
