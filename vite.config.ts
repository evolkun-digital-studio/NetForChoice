import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
  if (command === "serve") {
    // Vite reuses the Node process on .env edits. Remove only our previous
    // file overrides so loadEnv can read updates while preserving shell values.
    const runtime = globalThis as typeof globalThis & { xenoEnvKeys?: Set<string> };
    const injected = (runtime.xenoEnvKeys ??= new Set<string>());
    for (const key of injected) delete process.env[key];
    injected.clear();
    if (process.env["GEMINI_API_KEY"] === "") delete process.env["GEMINI_API_KEY"];
    const env = loadEnv(mode, process.cwd(), ["GEMINI_", "CHAT_", "DAILY_CHAT_LIMIT", "UPSTASH_"]);
    for (const [key, value] of Object.entries(env)) {
      if (process.env[key] !== undefined || !value) continue;
      process.env[key] = value;
      injected.add(key);
    }
  }
  return {
    plugins: [
      tsconfigPaths(),
      tailwindcss(),
      tanstackStart({
        server: { entry: "server" },
      }),
      react(),
    ],
  };
});
