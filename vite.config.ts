import react from "@vitejs/plugin-react";
import checker from "vite-plugin-checker";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [tsconfigPaths(), react(), checker({ typescript: true })],
  test: {
    environment: "node",
    setupFiles: ["./src/test/setup.ts"],
  },
});
