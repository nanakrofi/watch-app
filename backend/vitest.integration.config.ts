// vitest.config.integration.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/tests/integration/**/*.test.ts"],
    fileParallelism: false,
    globalSetup: "/src/tests/setup.ts",
  },
});
