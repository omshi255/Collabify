import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Specify the server configuration to run on a specific port
  server: {
    port: 5173,
  },
});
