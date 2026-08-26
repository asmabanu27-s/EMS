import { build } from "esbuild";
import { resolve } from "node:path";

await build({
  entryPoints: ["src/server.ts"],
  outdir: "dist",
  platform: "node",
  format: "esm",
  target: "es2023",
  bundle: true,
  sourcemap: true,
  packages: "external",
  alias: {
    "@": resolve("./src"),
  },
  logLevel: "info",
});