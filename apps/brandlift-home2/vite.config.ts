import {default as tailwindcss} from "@tailwindcss/vite";
import {default as react} from "@vitejs/plugin-react";
import {defineConfig} from "vite";

// Served from this uploads folder on WordPress; public/img is copied there as img/.
export const WP_ASSET_BASE = "/wp-content/uploads/bl-site/";

export default defineConfig(({isSsrBuild}) => ({
  base: WP_ASSET_BASE,
  build: isSsrBuild
    ? {emptyOutDir: false}
    : {
        cssCodeSplit: false,
        manifest: true,
        rollupOptions: {
          input: "src/entry-client.tsx",
          output: {
            assetFileNames: "assets/[name]-[hash][extname]",
            chunkFileNames: "assets/[name]-[hash].js",
            entryFileNames: "assets/site-[hash].js",
          },
        },
      },
  plugins: [react(), tailwindcss()],
}));
