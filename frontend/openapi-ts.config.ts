import type { UserConfig } from "@hey-api/openapi-ts";

const config: UserConfig = {
  input: "http://localhost:3000/docs-json",
  output: {
    path: "src/shared/api",
    postProcess: ["oxfmt"],
  },
  plugins: [
    { name: "@hey-api/client-fetch", baseUrl: "http://localhost:3000" },
    { enums: "javascript", name: "@hey-api/typescript" },
    { name: "@tanstack/react-query", includeInEntry: true },
    "@hey-api/sdk",
    "@hey-api/schemas",
  ],
};

export default config;
