import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.data.ts", "src/**/*.fixture.ts", "src/**/*.suite.ts"],
      reporter: ["text", "json-summary"],
      reportOnFailure: true,
      thresholds: { lines: 72, branches: 71, functions: 68, statements: 72 },
    },
  },
});
