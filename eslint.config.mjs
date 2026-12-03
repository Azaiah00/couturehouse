import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-html-link-for-pages": "off" } }, // Static Netlify export uses native anchors intentionally.
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    ".netlify/**",
    "dist/**",
    "out/**",
    "build/**",
    "couturehouse.co-audit/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
