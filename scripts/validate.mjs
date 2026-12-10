import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlFiles = ["index.html", "teachers.html", "first-visit.html", "private.html"];
const js = fs.readFileSync(path.join(root, "js", "main.js"), "utf8");
const css = fs.readFileSync(path.join(root, "css", "styles.css"), "utf8");
const problems = [];
const allIds = new Set();
let totalUrls = 0;

for (const file of htmlFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    problems.push(`missing page: ${file}`);
    continue;
  }
  const html = fs.readFileSync(fullPath, "utf8");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) problems.push(`${file}: duplicate id ${id}`);
    seen.add(id);
    allIds.add(id);
  }

  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const u = m[1];
    totalUrls++;
    if (/^(#|mailto:|tel:|https?:|data:)/.test(u)) continue;
    const clean = u.split("#")[0].split("?")[0];
    if (!fs.existsSync(path.join(root, clean))) problems.push(`${file}: missing local file ${u}`);
  }

  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!seen.has(m[1])) problems.push(`${file}: missing anchor target #${m[1]}`);
  }

  for (const m of html.matchAll(/src="(assets\/[^"]+)"/g)) {
    const p = path.join(root, m[1]);
    if (!fs.existsSync(p)) problems.push(`${file}: missing asset ${m[1]}`);
    else if (!/\.(png|jpe?g|webp)$/.test(m[1])) problems.push(`${file}: unsupported image format ${m[1]}`);
  }
}

for (const m of css.matchAll(/url\("([^"]+)"\)/g)) {
  const u = m[1];
  totalUrls++;
  if (!/^(data:|https?:)/.test(u)) {
    const file = u.startsWith("../") ? path.join(root, "css", u) : path.join(root, u);
    if (!fs.existsSync(file)) problems.push(`styles.css: missing file ${u}`);
  }
}

const jsIds = new Set([...js.matchAll(/getElementById\("([^"]+)"\)/g)].map((m) => m[1]));
for (const id of jsIds) {
  if (!allIds.has(id)) problems.push(`JS references missing id across all pages: ${id}`);
}

console.log(`pages: ${htmlFiles.length}, total unique ids: ${allIds.size}, js id refs: ${jsIds.size}, urls checked: ${totalUrls}`);
if (problems.length) {
  console.log("PROBLEMS:");
  for (const p of problems) console.log(" -", p);
  process.exitCode = 1;
} else {
  console.log("OK: all pages valid, zero duplicate ids, zero missing ids/anchors/assets");
}
