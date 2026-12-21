import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";
import { resolve } from "node:path";

dotenv.config({
  path: resolve(__dirname, "../.env"),
});

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
