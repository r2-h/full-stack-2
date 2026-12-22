import { defineConfig } from "drizzle-kit";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

process.loadEnvFile(resolve(__dirname, "../.env"));

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (checked ../.env)");

export default defineConfig({
  dialect: "postgresql",
  schema: resolve(__dirname, "src/db/schema.ts"),
  out: resolve(__dirname, "drizzle"),
  dbCredentials: { url },
});
