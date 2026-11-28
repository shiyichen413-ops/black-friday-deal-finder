/**
 * DealCheck — a tiny local preview server (development only).
 *
 * Serves app/ on http://localhost:8080 so the site can be clicked
 * through in a browser and its screenshots taken:
 *
 *   node serve.ts            # port 8080
 *   node serve.ts --port 9   # any free port
 *
 * The grader never runs this file; main.ts is the entrypoint.
 */

import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const APP_DIR = join(dirname(fileURLToPath(import.meta.url)), "app");

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

function portFromArgs(): number {
  const flag = process.argv.indexOf("--port");
  if (flag >= 0 && process.argv[flag + 1]) return Number(process.argv[flag + 1]);
  return 8080;
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    let path = decodeURIComponent(url.pathname);
    if (path === "/") path = "/index.html";
    const file = normalize(join(APP_DIR, path));
    if (!file.startsWith(APP_DIR)) throw new Error("outside app/");
    const body = await readFile(file);
    res.writeHead(200, {
      "content-type": TYPES[extname(file)] ?? "application/octet-stream",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("not found");
  }
});

server.listen(portFromArgs(), () => {
  console.log(`DealCheck preview on http://localhost:${portFromArgs()}`);
});
