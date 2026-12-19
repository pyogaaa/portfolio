import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],

    server: {
        proxy: {
            "/api": {
                target: "https://yp-folio.vercel.app",
                changeOrigin: true,
            },
        },
    },

    build: {
        sourcemap: false,
    },
});