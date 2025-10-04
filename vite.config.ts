import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // ✅ must be inside `server`
    port: 5173, // optional
    open: true, // optional, opens browser automatically
  },
});
