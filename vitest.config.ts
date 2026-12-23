import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Only ends a hung run. Tests bound their own work in search steps, so a slow machine does not change a result.
    testTimeout: 600_000,
    hookTimeout: 600_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.data.ts", "src/**/*.fixture.ts", "src/**/*.suite.ts"],
      reporter: ["text", "json-summary"],
      reportOnFailure: true,
      thresholds: { lines: 76, branches: 75, functions: 72, statements: 76 },
    },
  },
});
