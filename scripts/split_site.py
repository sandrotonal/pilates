# -*- coding: utf-8 -*-
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = (root / "prompt.md").read_text(encoding="utf-8")

style_start = src.index("<style>") + len("<style>")
style_end = src.index("</style>")
css = src[style_start:style_end].strip() + "\n"

head_open = src.index("<!doctype html>")
body_start = src.index("<body>")
script_start = src.index("<script>")
script_end = src.index("</script>")

head = src[head_open:src.index("</head>")]
# rebuild head without inline style
head_lines = []
for line in head.splitlines():
    if line.strip() == "<style>" or (head_lines and head_lines[-1] == "IN_STYLE"):
        if line.strip() == "</style>":
            head_lines[-1] = '  <link rel="stylesheet" href="css/styles.css">'
        else:
            head_lines[-1] = "IN_STYLE"
        continue
    head_lines.append(line)
head = "\n".join(head_lines).replace(
    '<html lang="en">',
    '<html lang="en" class="has-sheet">',
)
head = head.replace(
    "</head>",
    '  <script src="js/main.js" defer></script>\n</head>',
)

body = src[body_start:script_start].rstrip()
replacements = {
    'id="img-reformer" alt="Studio reformer in oak, leather and brushed steel" decoding="async">':
        'id="img-reformer" src="assets/images/reformer.png" width="1400" height="660" alt="Studio reformer in oak, leather and brushed steel" decoding="async">',
    'id="lab-frame" alt="" aria-hidden="true" decoding="async">':
        'id="lab-frame" src="assets/images/lab-frame.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="lab-spring-red" alt="" aria-hidden="true" decoding="async">':
        'id="lab-spring-red" src="assets/images/lab-spring-red.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="lab-spring-blue" alt="" aria-hidden="true" decoding="async">':
        'id="lab-spring-blue" src="assets/images/lab-spring-blue.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="lab-spring-green" alt="" aria-hidden="true" decoding="async">':
        'id="lab-spring-green" src="assets/images/lab-spring-green.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="lab-spring-yellow" alt="" aria-hidden="true" decoding="async">':
        'id="lab-spring-yellow" src="assets/images/lab-spring-yellow.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="lab-carriage" alt="" aria-hidden="true" decoding="async">':
        'id="lab-carriage" src="assets/images/lab-carriage.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="lab-footbar" alt="" aria-hidden="true" decoding="async">':
        'id="lab-footbar" src="assets/images/lab-footbar.png" width="1400" height="660" alt="" aria-hidden="true" decoding="async">',
    'id="img-ball" alt="Sage mini Pilates ball" decoding="async">':
        'id="img-ball" src="assets/images/ball.png" width="620" height="620" alt="Sage mini Pilates ball" loading="lazy" decoding="async">',
    'id="img-block" alt="Raw cork Pilates block" decoding="async">':
        'id="img-block" src="assets/images/block.png" width="680" height="520" alt="Raw cork Pilates block" loading="lazy" decoding="async">',
    'id="img-spring" alt="Brushed steel reformer spring" decoding="async">':
        'id="img-spring" src="assets/images/spring.png" width="820" height="320" alt="Brushed steel reformer spring" loading="lazy" decoding="async">',
    'placeholder="Your name">':
        'placeholder="Your name" maxlength="80" required>',
    'placeholder="you@example.com">':
        'placeholder="you@example.com" maxlength="120" required>',
}
for a, b in replacements.items():
    if a not in body:
        raise SystemExit(f"missing HTML snippet: {a}")
    body = body.replace(a, b)

js = src[script_start + len("<script>"):script_end].strip() + "\n"

css_extra = """
:root { --sheet: url("../assets/images/sheet.png"); }

html { -webkit-text-size-adjust: 100%; }
img { max-width: 100%; height: auto; }
.site-head { padding-top: env(safe-area-inset-top); height: calc(56px + env(safe-area-inset-top)); }
.menu-inner { padding-top: calc(92px + env(safe-area-inset-top)); }
#cue { bottom: calc(18px + env(safe-area-inset-bottom)); }

@media (max-width: 1180px) {
  html { scroll-padding-top: 64px; }
}
@media (max-width: 960px) {
  .lab-stage { max-width: 100%; }
  .machine-cutout { width: 100%; }
  .readouts { gap: 0; }
}
@media (max-width: 860px) {
  .menu-meta { grid-template-columns: minmax(0, 1fr); }
  .film-head { flex-wrap: wrap; }
  .objects { padding-bottom: var(--s5); }
}
@media (max-width: 480px) {
  :root { --gutter: 16px; }
  .ml-text { font-size: clamp(26px, 8vw, 40px); }
  .statement { max-width: none; }
  .pacer { flex-wrap: wrap; }
  .foot-bar { flex-direction: column; }
  .ctrl-actions { flex-wrap: wrap; }
}

@media (hover: none) and (pointer: coarse) {
  .row-head:hover .row-title { transform: none; }
  .sess:hover { padding-left: 0; }
  .menu-link:hover .ml-text { transform: none; }
}
"""

marker = ":root {"
if not css.startswith(":root"):
    raise SystemExit("unexpected css start")
# inject sheet after first :root block opening - actually add extra at end
css = css + "\n" + css_extra.lstrip()

(root / "css").mkdir(exist_ok=True)
(root / "js").mkdir(exist_ok=True)
(root / "assets" / "images").mkdir(parents=True, exist_ok=True)
(root / "scripts").mkdir(exist_ok=True)

(root / "css" / "styles.css").write_text(css, encoding="utf-8")
(root / "index.html").write_text(head + "\n" + body + "\n\n</body>\n</html>\n", encoding="utf-8")
(root / "js" / "main.js").write_text(js, encoding="utf-8")

# drawing functions for PNG generator
start = src.index("  const SPRING_KG")
end = src.index("  function createTiles()")
draw = src[start:end]
draw = draw.replace(
    'function exportImage(c) { const w = c.toDataURL("image/webp", 0.92); return w.startsWith("data:image/webp") ? w : c.toDataURL("image/png"); }',
    'function exportImage(c) { return c.toBuffer("image/png"); }',
)
draw = draw.replace(
    'function surface(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }',
    'function surface(w, h) { return createCanvas(w, h); }',
)
draw = draw.replace(
    """  function buildAssets() {
    root.style.setProperty("--sheet", `url("${buildSheet()}")`);
    root.classList.add("has-sheet");
    document.getElementById("img-reformer").src = buildReformerPart("full");
    document.getElementById("lab-frame").src = buildReformerPart("frame");
    document.getElementById("lab-carriage").src = buildReformerPart("carriage");
    document.getElementById("lab-footbar").src = buildReformerPart("footbar");
    for (const k of Object.keys(SPRING_KG)) document.getElementById(`lab-spring-${k}`).src = buildReformerPart(k);
    document.getElementById("img-ball").src = buildBall();
    document.getElementById("img-block").src = buildBlock();
    document.getElementById("img-spring").src = buildSpring();
  }
""",
    "",
)
gen = f"""import {{ createCanvas }} from "@napi-rs/canvas";
import fs from "node:fs";
import path from "node:path";
import {{ fileURLToPath }} from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "assets", "images");
fs.mkdirSync(outDir, {{ recursive: true }});

const rnd = (n) => {{ const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }};
const rgba = (hex, a) => {{ const n = parseInt(hex.slice(1), 16); return `rgba(${{(n >> 16) & 255}}, ${{(n >> 8) & 255}}, ${{n & 255}}, ${{a}})`; }};

{draw}

function write(name, buf) {{
  const dest = path.join(outDir, name);
  fs.writeFileSync(dest, buf);
  console.log("wrote", dest, buf.length);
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
"""
(root / "scripts" / "generate-images.mjs").write_text(gen, encoding="utf-8")
print("split ok", len(css), len(js), len(body))
