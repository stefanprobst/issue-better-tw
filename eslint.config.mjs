import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tw from "eslint-plugin-better-tailwindcss";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  tw.configs.recommended,
  {
    settings: {
      "better-tailwindcss": {
        entryPoint: "app/globals.css",
      },
    },
    rules: {
      		"better-tailwindcss/no-unknown-classes": "error",
		"better-tailwindcss/no-conflicting-classes": "error",
		"better-tailwindcss/no-restricted-classes": "error",
		"better-tailwindcss/enforce-canonical-classes": "error",
		"better-tailwindcss/enforce-consistent-class-order": ["error", { order: "strict" }],
		"better-tailwindcss/enforce-consistent-important-position": "off",
		"better-tailwindcss/enforce-consistent-line-wrapping": "off",
		"better-tailwindcss/enforce-consistent-variable-syntax": "error",
		"better-tailwindcss/enforce-consistent-variant-order": "error",
		"better-tailwindcss/enforce-logical-properties": "error",
		"better-tailwindcss/enforce-shorthand-classes": "off",
		"better-tailwindcss/no-deprecated-classes": "error",
		"better-tailwindcss/no-duplicate-classes": "error",
		"better-tailwindcss/no-unnecessary-whitespace": "error",
    },
  },
]);

export default eslintConfig;
