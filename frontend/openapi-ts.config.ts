import type { UserConfig } from "@hey-api/openapi-ts";

const config: UserConfig = {
  input: "http://localhost:3000/docs-json",
  output: "src/shared/api",
  plugins: [
    "@hey-api/typescript",
    "@hey-api/sdk",
    { name: "@hey-api/client-fetch", baseUrl: "http://localhost:3000" },
    {
      name: "@tanstack/react-query",
      includeInEntry: true,
      useMutation: "use{{name}}",
    },
  ],
};

export default config;
