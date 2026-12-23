import type { UserConfig } from "@hey-api/openapi-ts";

process.loadEnvFile(".env");
const server = process.env.SERVER;
if (!server) throw new Error("SERVER is not defined in .env");

const config: UserConfig = {
  input: `${server}/docs-json`,
  output: {
    path: "src/shared/api",
    postProcess: ["oxfmt"],
  },
  plugins: [
    { name: "@hey-api/client-fetch", baseUrl: server },
    { enums: "javascript", name: "@hey-api/typescript" },
    { name: "@tanstack/react-query", includeInEntry: true },
    "@hey-api/sdk",
    "@hey-api/schemas",
  ],
};

export default config;
