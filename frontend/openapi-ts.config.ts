import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { UserConfig } from "@hey-api/openapi-ts";

// Local codegen reads the single repo-root .env (production builds skip codegen entirely)
const envFile = resolve(process.cwd(), "../.env");
if (existsSync(envFile)) process.loadEnvFile(envFile);

const server = `http://localhost:${process.env.PORT ?? 3000}`;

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
