import { resolve } from "node:path";
import { heyApiPlugin } from "@hey-api/vite-plugin";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type PluginOption } from "vite";

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const rootEnv = loadEnv(mode, resolve(process.cwd(), ".."), "");
  const apiPort = rootEnv.PORT ?? "3000";
  const plugins: PluginOption[] = [react(), babel({ presets: [reactCompilerPreset()] })];

  // Production builds reuse the committed API client and do not call the backend for /docs-json
  if (process.env.SKIP_OPENAPI !== "true") {
    const { default: openapiConfig } = await import("./openapi-ts.config.ts");
    plugins.push(heyApiPlugin({ config: openapiConfig }));
  }

  return {
    plugins,
    server: {
      // Same-origin API in dev, mirroring the nginx proxy in production
      proxy: {
        "/test": `http://localhost:${apiPort}`,
      },
    },
  };
});
