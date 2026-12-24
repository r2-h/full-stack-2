import { heyApiPlugin } from "@hey-api/vite-plugin";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type PluginOption } from "vite";

// https://vite.dev/config/
export default defineConfig(async () => {
  const plugins: PluginOption[] = [react(), babel({ presets: [reactCompilerPreset()] })];

  // Production builds reuse the committed API client and do not call the backend for /docs-json  // ??
  if (process.env.SKIP_OPENAPI !== "true") {
    const { default: openapiConfig } = await import("./openapi-ts.config.ts");
    plugins.push(heyApiPlugin({ config: openapiConfig }));
  }

  return { plugins }; 
});
