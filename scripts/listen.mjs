import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const mode = process.argv[2] === "dev" ? "dev" : "start";
const port = process.env.PORT?.trim() || "43127";
const hostname =
  mode === "dev" && !process.env.PORT?.trim() ? "127.0.0.1" : "0.0.0.0";

const child = spawn(
  process.execPath,
  [nextBin, mode, "-H", hostname, "-p", port],
  { stdio: "inherit" },
);

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
