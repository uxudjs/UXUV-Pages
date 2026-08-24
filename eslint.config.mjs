import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "release/**", "artifacts/**", "work-products/debug/**", "work-products/tests/artifacts/**", "work-products/tests/work/**", "next-env.d.ts"]),
]);
