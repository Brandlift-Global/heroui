import {default as tailwindcss} from "@tailwindcss/vite";
import {default as react} from "@vitejs/plugin-react";
import {defineConfig} from "vite";

// Fixed file names: WordPress enqueues these paths directly and busts caches with a version query.
export default defineConfig(({isSsrBuild}) => ({
  build: isSsrBuild
    ? {emptyOutDir: false}
    : {
        cssCodeSplit: false,
        rollupOptions: {
          input: "src/entry-client.tsx",
          output: {
            assetFileNames: "home2[extname]",
            entryFileNames: "home2.js",
          },
        },
      },
  plugins: [react(), tailwindcss()],
}));
