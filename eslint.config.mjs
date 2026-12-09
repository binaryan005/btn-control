import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import react from "eslint-plugin-react";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    plugins: { react },
    rules: { "react/jsx-no-literals": ["error", { "noStrings": true, "ignoreProps": true }] },
  },
  globalIgnores([".next/**", "dist/**", "node_modules/**"]),
]);
