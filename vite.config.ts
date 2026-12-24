import { resolve } from "node:path";
import { defineConfig } from "vite";

// Each page is a folder with its own index.html, so it is served at a clean
// URL (/privacy/, /terms/ ...). Add new pages here or they won't be built.
const page = (path: string) => resolve(import.meta.dirname, path);

export default defineConfig({
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: page("index.html"),
        privacy: page("privacy/index.html"),
        terms: page("terms/index.html"),
        deleteAccount: page("delete-account/index.html"),
        support: page("support/index.html"),
        childSafety: page("child-safety/index.html"),
      },
    },
  },
});
