import { createCanvas, loadImage } from "@napi-rs/canvas";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "assets", "images");
for (const f of fs.readdirSync(dir)) {
  const img = await loadImage(path.join(dir, f));
  const c = createCanvas(img.width, img.height);
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, img.width, img.height).data;
  let transparent = 0, minA = 255;
  for (let i = 3; i < d.length; i += 4) { if (d[i] < 255) transparent++; if (d[i] < minA) minA = d[i]; }
  const corners = [[0, 0], [img.width - 1, 0], [0, img.height - 1], [img.width - 1, img.height - 1]].map(([x, y]) => d[(y * img.width + x) * 4 + 3]);
  console.log(f.padEnd(24), `${img.width}x${img.height}`, `alpha<255: ${(transparent / (d.length / 4) * 100).toFixed(1)}%`, `minA: ${minA}`, `corners: ${corners.join(",")}`);
}
