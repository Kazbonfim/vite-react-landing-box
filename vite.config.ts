import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Alterações: porta 5174 para não conflitar com o app principal em 5173
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true,
    host: "0.0.0.0",
    port: 5174,
  },
});
