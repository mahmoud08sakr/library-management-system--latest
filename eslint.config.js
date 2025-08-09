module.exports = [
  {
    ignores: ["node_modules/**"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        require: "readonly",
        module: "readonly",
        exports: "readonly"
      }
    },
    files: ["**/*.js"],
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off"
    }
  }
];
