import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const appDir = ".next/server/app";
const htmlFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
})(appDir);

const rows = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const tags = [...html.matchAll(/<script([^>]*)src="\/_next\/(static\/chunks\/[^"]+?\.js)"([^>]*)>/g)];
  const seen = new Set();
  let raw = 0;
  let gz = 0;
  let gzModern = 0;

  for (const tag of tags) {
    const attrs = `${tag[1]} ${tag[3]}`;
    const src = tag[2];
    if (seen.has(src)) continue;
    seen.add(src);
    const buffer = fs.readFileSync(path.join(".next", src));
    raw += buffer.length;
    const gzipped = zlib.gzipSync(buffer).length;
    gz += gzipped;
    if (!/nomodule/i.test(attrs)) gzModern += gzipped;
  }

  let route = `/${path.relative(appDir, file).split(path.sep).join("/").replace(/\.html$/, "")}`;
  if (route === "/index") route = "/";
  if (route.endsWith("/index")) route = route.slice(0, -6);

  rows.push({ route, raw: raw / 1024, gz: gz / 1024, gzModern: gzModern / 1024 });
}

rows.sort((a, b) => a.route.localeCompare(b.route));

const pad = (value, width) => String(value).padStart(width);
console.log("route".padEnd(16) + pad("First Load JS", 15) + pad("gzip", 10) + pad("raw", 10));
for (const row of rows) {
  console.log(
    row.route.padEnd(16) +
      pad(row.gzModern.toFixed(1) + " kB", 15) +
      pad(row.gz.toFixed(1) + " kB", 10) +
      pad(row.raw.toFixed(0) + " kB", 10),
  );
}
