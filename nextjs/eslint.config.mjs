import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat();

export default [
  { ignores: ["**/.next/**", "**/node_modules/**", "next-env.d.ts"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "react/no-unescaped-entities": "off",
      "prefer-const": "warn",
      "@next/next/no-img-element": "warn",
    },
  },
];
