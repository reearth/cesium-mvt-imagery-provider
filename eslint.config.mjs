import config from "eslint-config-reearth";

/** @type { import("eslint").Linter.Config[] } */
export default [
  ...config("cesium-mvt-imagery-provider"),
  { ignores: ["dist", "example/dist"] },
  {
    // Style rules added by eslint-config-reearth 0.4.0 that the existing source does not follow.
    // Switched off so the dev-tooling upgrade does not touch src/; fix them in a separate change.
    rules: {
      "import/no-extraneous-dependencies": "off",
      "@typescript-eslint/no-invalid-void-type": "off",
      "@typescript-eslint/class-literal-property-style": "off",
      "@typescript-eslint/consistent-type-assertions": "off",
      "@typescript-eslint/prefer-for-of": "off",
    },
  },
];
