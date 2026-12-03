import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" é obrigatório: a versão é servida sob /versions/... no Velino,
// então todos os assets precisam de caminho relativo.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
