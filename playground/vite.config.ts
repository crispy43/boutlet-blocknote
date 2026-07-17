import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { webpackStats } from "rollup-plugin-webpack-stats";
import Inspect from "vite-plugin-inspect";

import tailwindcss from "@tailwindcss/vite";

import { defineConfig } from "vite";
// import eslintPlugin from "vite-plugin-eslint";
// https://vitejs.dev/config/
export default defineConfig((conf) => ({
  plugins: [react(), webpackStats(), Inspect(), tailwindcss()],
  optimizeDeps: {
    // link: ['vite-react-ts-components'],
  },
  build: {
    sourcemap: true,
  },
  resolve: {
    alias:
      conf.command === "build"
        ? undefined
        : {
            "@crispy43/blocknote-core": resolve(__dirname, "../packages/core/src"),
            "@crispy43/blocknote-react": resolve(__dirname, "../packages/react/src"),
            "@crispy43/blocknote-ariakit": resolve(__dirname, "../packages/ariakit/src"),
            "@crispy43/blocknote-mantine": resolve(__dirname, "../packages/mantine/src"),
            "@crispy43/blocknote-shadcn": resolve(__dirname, "../packages/shadcn/src"),
            "@crispy43/blocknote-xl-ai": resolve(__dirname, "../packages/xl-ai/src"),
            "@crispy43/blocknote-xl-docx-exporter": resolve(
              __dirname,
              "../packages/xl-docx-exporter/src",
            ),
            "@crispy43/blocknote-xl-odt-exporter": resolve(
              __dirname,
              "../packages/xl-odt-exporter/src",
            ),
            "@crispy43/blocknote-xl-pdf-exporter": resolve(
              __dirname,
              "../packages/xl-pdf-exporter/src",
            ),
            "@shared": resolve(__dirname, "../shared"),
            "@crispy43/blocknote-xl-multi-column": resolve(
              __dirname,
              "../packages/xl-multi-column/src",
            ),
            // "@liveblocks/react-blocknote": resolve(
            //   __dirname,
            //   "../../liveblocks/packages/liveblocks-react-blocknote/src/",
            // ),
            "@crispy43/blocknote-xl-email-exporter": resolve(
              __dirname,
              "../packages/xl-email-exporter/src",
            ),
            /*
            This can be used when developing against a local version of liveblocks:
            
            "@liveblocks/core": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-core/src/"),
            "@liveblocks/react": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-react/src/"),
            "@liveblocks/react-tiptap": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-react-tiptap/src/"),
            "@liveblocks/react-blocknote/styles.css": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-react-blocknote/styles.css"),
            "@liveblocks/react-blocknote": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-react-blocknote/src/"),
            "@liveblocks/react-ui/styles.css": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-react-ui/styles.css"),
            "@liveblocks/react-ui": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-react-ui/src/"),
            "@liveblocks/client": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-client/src/"),
            "@liveblocks/yjs": path.resolve(__dirname, "../../liveblocks/packages/liveblocks-yjs/src/"),
            "@tiptap/suggestion": path.resolve(__dirname, "../node_modules/@tiptap/suggestion/"),
            "yjs": path.resolve(__dirname, "../node_modules/yjs/"),
            */
          },
  },
}));
