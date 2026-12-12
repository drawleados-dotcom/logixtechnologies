// Tiny static file server for previewing the site locally. No dependencies.
// Usage: node scripts/serve.mjs [port]   (default 3000)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { networkInterfaces } from "node:os";

const root = resolve(".");
const port = Number(process.argv[2]) || 3000;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2",
};

createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = normalize(join(root, urlPath));
    if (!file.startsWith(root)) throw Object.assign(new Error("forbidden"), { code: 403 });
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(body);
  } catch (err) {
    res.writeHead(err.code === 403 ? 403 : 404, { "Content-Type": "text/plain" });
    res.end(err.code === 403 ? "Forbidden" : "Not found");
  }
}).listen(port, () => {
  console.log(`Local:   http://localhost:${port}`);
  for (const nets of Object.values(networkInterfaces())) {
    for (const n of nets ?? []) if (n.family === "IPv4" && !n.internal) console.log(`Network: http://${n.address}:${port}`);
  }
});
