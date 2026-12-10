# -*- coding: utf-8 -*-
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = (root / "prompt.md").read_text(encoding="utf-8")

# Isolate drawing helpers only
start = src.index("  function surface(")
end = src.index("  function buildAssets()")
draw = src[start:end]
draw = draw.replace(
    'function surface(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }',
    "function surface(w, h) { return createCanvas(w, h); }",
)
draw = draw.replace(
    'function exportImage(c) { const w = c.toDataURL("image/webp", 0.92); return w.startsWith("data:image/webp") ? w : c.toDataURL("image/png"); }',
    'function exportImage(c) { return c.toBuffer("image/png"); }',
)

gen = f'''import {{ createCanvas }} from "@napi-rs/canvas";
import fs from "node:fs";
import path from "node:path";
import {{ fileURLToPath }} from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "assets", "images");
fs.mkdirSync(outDir, {{ recursive: true }});

const SPRING_KG = {{ red: 25, blue: 18, green: 12, yellow: 5 }};
const SPRING_COLOR = {{ red: "#a8503c", blue: "#5c718f", green: "#7d846b", yellow: "#b28a4c" }};
const SPRING_Y = {{ red: 318, blue: 330, green: 342, yellow: 354 }};
const rnd = (n) => {{ const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }};
const rgba = (hex, a) => {{ const n = parseInt(hex.slice(1), 16); return `rgba(${{(n >> 16) & 255}}, ${{(n >> 8) & 255}}, ${{n & 255}}, ${{a}})`; }};

{draw}

function write(name, buf) {{
  const dest = path.join(outDir, name);
  fs.writeFileSync(dest, buf);
  console.log("wrote", path.relative(path.join(__dirname, ".."), dest), buf.length);
}}

write("sheet.png", buildSheet());
write("reformer.png", buildReformerPart("full"));
write("lab-frame.png", buildReformerPart("frame"));
write("lab-carriage.png", buildReformerPart("carriage"));
write("lab-footbar.png", buildReformerPart("footbar"));
for (const k of Object.keys(SPRING_KG)) write(`lab-spring-${{k}}.png`, buildReformerPart(k));
write("ball.png", buildBall());
write("block.png", buildBlock());
write("spring.png", buildSpring());
'''
(root / "scripts" / "generate-images.mjs").write_text(gen, encoding="utf-8")
print("generator rebuilt", len(draw))
