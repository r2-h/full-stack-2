import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { UserConfig } from "@hey-api/openapi-ts";

// Local codegen reads the single repo-root .env (production builds skip codegen entirely)
const envFile = resolve(process.cwd(), "../.env");
if (existsSync(envFile)) process.loadEnvFile(envFile);

const server = `http://localhost:${process.env.PORT}`;

const config: UserConfig = {
  // Swagger отдаёт OpenAPI-схему по /api/docs-json (все маршруты backend под /api)
  input: `${server}/api/docs-json`,
  output: {
    path: "src/shared/api",
    postProcess: ["oxfmt"],
  },
  plugins: [
    "@hey-api/client-fetch",
    { enums: "javascript", name: "@hey-api/typescript" },
    { name: "@tanstack/react-query", includeInEntry: true },
    "@hey-api/sdk",
    "@hey-api/schemas",
  ],
};

export default config;
