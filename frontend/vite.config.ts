import { resolve } from "node:path";
import { heyApiPlugin } from "@hey-api/vite-plugin";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type PluginOption } from "vite";

// https://vite.dev/config/
export default defineConfig(async () => {
  // Единый .env лежит в корне репозитория (на уровень выше frontend).
  // В клиент Vite отдаёт только переменные с префиксом VITE_ (например VITE_API_URL).
  const { default: openapiConfig } = await import("./openapi-ts.config.ts");
  const plugins: PluginOption[] = [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    // Генерируем API-клиент только в dev-режиме (vite serve).
    // При vite build плагин игнорируется, сборка использует закоммиченный клиент
    // и не требует запущенного backend.
    heyApiPlugin({ config: openapiConfig, vite: { apply: "serve" } }),
    tailwindcss(),
  ];

  return {
    envDir: resolve(process.cwd(), ".."),
    plugins,
  };
});
