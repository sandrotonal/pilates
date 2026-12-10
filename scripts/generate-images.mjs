import { createCanvas } from "@napi-rs/canvas";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "assets", "images");
fs.mkdirSync(outDir, { recursive: true });

const SPRING_KG = { red: 25, blue: 18, green: 12, yellow: 5 };
const SPRING_COLOR = { red: "#a8503c", blue: "#5c718f", green: "#7d846b", yellow: "#b28a4c" };
const SPRING_Y = { red: 318, blue: 330, green: 342, yellow: 354 };
const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };

  function surface(w, h) { return createCanvas(w, h); }
  function exportImage(c) { return c.toBuffer("image/png"); }
  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  let grainTile = null;
  function grain() {
    if (grainTile) return grainTile;
    const c = surface(160, 160);
    const g = c.getContext("2d");
    const d = g.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = 120 + Math.floor(rnd(i) * 135);
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 26;
    }
    g.putImageData(d, 0, 0);
    grainTile = c;
    return c;
  }

  function addGrain(ctx, x, y, w, h, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.globalCompositeOperation = "overlay";
    ctx.fillStyle = ctx.createPattern(grain(), "repeat");
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function softLight(ctx, x, y, w, h, k) {
    const g = ctx.createLinearGradient(x, y, x + w * k, y + h);
    g.addColorStop(0, "rgba(255,255,255,0.34)");
    g.addColorStop(0.45, "rgba(255,255,255,0.06)");
    g.addColorStop(1, "rgba(90,74,52,0.16)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  function vignette(ctx, x, y, w, h, s) {
    const g = ctx.createRadialGradient(x + w * 0.42, y + h * 0.38, w * 0.12, x + w * 0.5, y + h * 0.5, w * 0.78);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, `rgba(46,36,22,${s})`);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  function wood(ctx, x, y, w, h, seed, tone) {
    const b = ctx.createLinearGradient(x, y, x, y + h);
    b.addColorStop(0, tone[0]); b.addColorStop(0.55, tone[1]); b.addColorStop(1, tone[2]);
    ctx.fillStyle = b;
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = 0; i < 40; i++) {
      const yy = y + (i / 40) * h + rnd(seed + i) * 3;
      ctx.beginPath();
      ctx.moveTo(x, yy);
      for (let sx = 0; sx <= w; sx += 26) ctx.lineTo(x + sx, yy + Math.sin((sx / w) * 7 + i * 0.7 + seed) * (1.6 + rnd(seed + i * 3) * 2.4));
      ctx.strokeStyle = rgba("#6d4f2c", 0.05 + rnd(seed + i * 5) * 0.1);
      ctx.lineWidth = 0.6 + rnd(seed + i * 7) * 2.2;
      ctx.stroke();
    }
    ctx.restore();
    addGrain(ctx, x, y, w, h, 0.5);
  }

  function linen(ctx, x, y, w, h, tone) {
    ctx.fillStyle = tone;
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(255,255,255,${0.05 + rnd(i) * 0.05})`;
      ctx.fillRect(x + i, y, 1.4, h);
      ctx.fillStyle = `rgba(120,104,80,${0.03 + rnd(i + 9) * 0.04})`;
      ctx.fillRect(x + i + 1.6, y, 1, h);
    }
    for (let j = 0; j < h; j += 3) {
      ctx.fillStyle = `rgba(255,255,255,${0.04 + rnd(j + 3) * 0.05})`;
      ctx.fillRect(x, y + j, w, 1.4);
    }
    ctx.restore();
    addGrain(ctx, x, y, w, h, 0.55);
  }

  function travertine(ctx, x, y, w, h, seed) {
    const g = ctx.createLinearGradient(x, y, x + w * 0.3, y + h);
    g.addColorStop(0, "#efe7d7"); g.addColorStop(0.6, "#e2d7c1"); g.addColorStop(1, "#d6c9ae");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = `rgba(196,180,152,${0.1 + rnd(seed + i * 3) * 0.16})`;
      ctx.fillRect(x, y + rnd(seed + i) * h, w, 1 + rnd(seed + i * 5) * 5);
    }
    for (let i = 0; i < 110; i++) {
      const pr = 1 + rnd(seed + i * 19) * 4;
      ctx.fillStyle = `rgba(168,150,120,${0.12 + rnd(seed + i * 23) * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(x + rnd(seed + i * 7) * w, y + rnd(seed + i * 13) * h, pr, pr * 0.62, rnd(seed + i) * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    addGrain(ctx, x, y, w, h, 0.6);
  }

  function cork(ctx, x, y, w, h, seed) {
    const g = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
    g.addColorStop(0, "#e3c79c"); g.addColorStop(0.55, "#d3b183"); g.addColorStop(1, "#bd9a68");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const tones = ["#c69a63", "#e8d2ab", "#a87c4c", "#f0e0c2", "#8f6a3f"];
    const count = Math.round((w * h) / 300);
    for (let i = 0; i < count; i++) {
      const pr = 1.2 + rnd(seed + i * 11.3) * 5.2;
      ctx.fillStyle = rgba(tones[Math.floor(rnd(seed + i * 5.5) * tones.length)], 0.3 + rnd(seed + i * 2.2) * 0.45);
      ctx.beginPath();
      ctx.ellipse(x + rnd(seed + i * 3.1) * w, y + rnd(seed + i * 7.7) * h, pr, pr * (0.55 + rnd(seed + i) * 0.5), rnd(seed + i * 13) * 3.14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    addGrain(ctx, x, y, w, h, 0.7);
  }

  function upholstery(ctx, x, y, w, h, r, tone) {
    ctx.save();
    rr(ctx, x, y, w, h, r);
    ctx.clip();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, tone[0]); g.addColorStop(0.4, tone[1]); g.addColorStop(1, tone[2]);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    const s = ctx.createLinearGradient(x, y, x + w * 0.6, y + h);
    s.addColorStop(0, "rgba(255,255,255,0.3)"); s.addColorStop(0.5, "rgba(255,255,255,0.04)"); s.addColorStop(1, "rgba(80,66,48,0.14)");
    ctx.fillStyle = s;
    ctx.fillRect(x, y, w, h);
    addGrain(ctx, x, y, w, h, 0.85);
    ctx.strokeStyle = "rgba(120,104,80,0.26)";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x + 8, y + h * 0.5); ctx.lineTo(x + w - 8, y + h * 0.5); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    rr(ctx, x, y, w, h, r);
    ctx.strokeStyle = "rgba(90,74,52,0.2)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function chromeStroke(ctx, build, width) {
    const passes = [[width, "#4c5054"], [width * 0.78, "#8d9499"], [width * 0.5, "#d8dde1"], [width * 0.24, "#f6f8f9"]];
    for (const [w, color] of passes) {
      ctx.save();
      ctx.translate(0, -width * 0.06 * (1 - w / width));
      build(ctx);
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();
    }
  }

  function chromeRect(ctx, x, y, w, h, r) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, "#5c6165"); g.addColorStop(0.2, "#c3c9cd"); g.addColorStop(0.4, "#f2f5f6");
    g.addColorStop(0.62, "#aeb4b9"); g.addColorStop(0.85, "#6d7276"); g.addColorStop(1, "#43474a");
    ctx.fillStyle = g;
    rr(ctx, x, y, w, h, r);
    ctx.fill();
  }

  function sphere(ctx, cx, cy, r, light, base, dark) {
    const g = ctx.createRadialGradient(cx - r * 0.34, cy - r * 0.4, r * 0.04, cx, cy, r * 1.06);
    g.addColorStop(0, light); g.addColorStop(0.42, base); g.addColorStop(1, dark);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    const rim = ctx.createRadialGradient(cx + r * 0.42, cy + r * 0.5, r * 0.35, cx + r * 0.36, cy + r * 0.44, r * 1.02);
    rim.addColorStop(0, "rgba(255,255,255,0)"); rim.addColorStop(0.72, "rgba(255,255,255,0)"); rim.addColorStop(1, "rgba(255,255,255,0.4)");
    ctx.fillStyle = rim; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    const sp = ctx.createRadialGradient(cx - r * 0.36, cy - r * 0.44, 0, cx - r * 0.36, cy - r * 0.44, r * 0.46);
    sp.addColorStop(0, "rgba(255,255,255,0.5)"); sp.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sp; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    addGrain(ctx, cx - r, cy - r, r * 2, r * 2, 0.5);
    ctx.restore();
  }

  function coil(ctx, x0, y0, x1, y1, turns, amp, color, width) {
    const dx = x1 - x0, dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const steps = turns * 14;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const s = Math.sin(t * turns * Math.PI * 2) * amp;
      pts.push([x0 + dx * t + nx * s, y0 + dy * t + ny * s]);
    }
    const draw = (w, style, off) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0] + nx * off, pts[0][1] + ny * off);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + nx * off, pts[i][1] + ny * off);
      ctx.strokeStyle = style; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.stroke();
    };
    draw(width, rgba("#2b2b2b", 0.32), 1.2);
    draw(width * 0.86, color, 0);
    draw(width * 0.32, "rgba(255,255,255,0.55)", -width * 0.2);
  }

  function paintCell(ctx, index, x, y, s) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, s, s); ctx.clip();
    if (index === 0) {
      linen(ctx, x, y, s, s, "#efe7d8");
      wood(ctx, x + s * 0.06, y + s * 0.42, s * 0.88, s * 0.3, 3, ["#dcbf94", "#c8a577", "#a9834f"]);
      upholstery(ctx, x + s * 0.14, y + s * 0.24, s * 0.62, s * 0.2, 8, ["#efe8db", "#ded4c1", "#c3b7a1"]);
    } else if (index === 1) {
      linen(ctx, x, y, s, s, "#f2ece0");
      ctx.strokeStyle = "rgba(150,128,98,0.5)"; ctx.lineWidth = s * 0.035;
      ctx.beginPath(); ctx.ellipse(x + s * 0.36, y + s * 0.52, s * 0.15, s * 0.24, -0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + s * 0.62, y + s * 0.58, s * 0.13, s * 0.21, 0.25, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#c9a97e"; rr(ctx, x + s * 0.2, y + s * 0.16, s * 0.58, s * 0.09, 6); ctx.fill();
    } else if (index === 2) {
      cork(ctx, x, y, s, s, 17);
    } else if (index === 3) {
      linen(ctx, x, y, s, s, "#eee6d6");
      const cx = x + s * 0.5, cy = y + s * 0.52;
      for (let i = 9; i >= 1; i--) {
        const r = (s * 0.36 * i) / 9;
        const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
        g.addColorStop(0, i % 2 ? "#e4dbc8" : "#d8cdb7"); g.addColorStop(1, i % 2 ? "#c8bca4" : "#bfb298");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (index === 4) {
      linen(ctx, x, y, s, s, "#efeade");
      sphere(ctx, x + s * 0.52, y + s * 0.5, s * 0.3, "#d5dcc9", "#a9b39a", "#6f7a63");
    } else if (index === 5) {
      travertine(ctx, x, y, s, s, 41);
      upholstery(ctx, x + s * 0.16, y + s * 0.34, s * 0.4, s * 0.34, 14, ["#fbf7ef", "#eee7da", "#d6ccbb"]);
      upholstery(ctx, x + s * 0.46, y + s * 0.44, s * 0.38, s * 0.3, 14, ["#f7f2e8", "#e7dfd0", "#cec3b0"]);
    } else if (index === 6) {
      linen(ctx, x, y, s, s, "#e9e6df");
      for (let i = 0; i < 5; i++) {
        const yy = y + s * (0.2 + i * 0.15);
        coil(ctx, x + s * 0.1, yy, x + s * 0.9, yy + s * 0.02, 11, s * 0.028, i % 2 ? "#b9bfc4" : "#c9cfd4", s * 0.035);
      }
    } else if (index === 7) {
      linen(ctx, x, y, s, s * 0.62, "#f1e9db");
      wood(ctx, x, y + s * 0.62, s, s * 0.38, 29, ["#d8bb90", "#c2a173", "#a4834f"]);
      const g = ctx.createLinearGradient(x + s * 0.34, 0, x + s * 0.66, 0);
      g.addColorStop(0, "#d9d2c4"); g.addColorStop(0.3, "#fbf8f2"); g.addColorStop(0.62, "#efe9dd"); g.addColorStop(1, "#cdc5b6");
      ctx.fillStyle = g; rr(ctx, x + s * 0.34, y + s * 0.26, s * 0.32, s * 0.44, 12); ctx.fill();
      ctx.fillStyle = "#e8e1d4"; ctx.beginPath(); ctx.ellipse(x + s * 0.5, y + s * 0.26, s * 0.16, s * 0.045, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      travertine(ctx, x, y, s * 0.55, s, 61);
      linen(ctx, x + s * 0.5, y, s * 0.5, s, "#f3ece0");
      for (let i = 0; i < 7; i++) {
        const fx = x + s * 0.52 + i * s * 0.07;
        const g = ctx.createLinearGradient(fx, 0, fx + s * 0.07, 0);
        g.addColorStop(0, "rgba(255,255,255,0.4)"); g.addColorStop(0.5, "rgba(190,176,150,0.16)"); g.addColorStop(1, "rgba(140,124,98,0.22)");
        ctx.fillStyle = g; ctx.fillRect(fx, y, s * 0.07, s);
      }
    }
    softLight(ctx, x, y, s, s, 0.42);
    vignette(ctx, x, y, s, s, 0.16);
    ctx.restore();
  }

  function buildSheet() {
    const cell = 400;
    const sheet = surface(cell * 3, cell * 3);
    const ctx = sheet.getContext("2d");
    for (let i = 0; i < 9; i++) paintCell(ctx, i, (i % 3) * cell, Math.floor(i / 3) * cell, cell);
    const out = surface(1200, 1200);
    const o = out.getContext("2d");
    if ("filter" in o) o.filter = "blur(1.1px)";
    o.drawImage(sheet, 0, 0, 1200, 1200);
    o.filter = "none";
    return exportImage(out);
  }

  function drawFrame(ctx) {
    ctx.fillStyle = "#3b3e41";
    rr(ctx, 168, 430, 26, 132, 5); ctx.fill();
    rr(ctx, 1206, 430, 26, 132, 5); ctx.fill();
    chromeRect(ctx, 150, 548, 62, 16, 8);
    chromeRect(ctx, 1188, 548, 62, 16, 8);
    wood(ctx, 96, 384, 1208, 52, 7, ["#d9bd93", "#c6a476", "#a07c4c"]);
    wood(ctx, 96, 352, 1208, 30, 11, ["#cbab7f", "#b8956a", "#95744a"]);
    wood(ctx, 88, 330, 34, 108, 13, ["#d5b78c", "#c19f72", "#9d7a4b"]);
    wood(ctx, 1278, 330, 34, 108, 17, ["#d5b78c", "#c19f72", "#9d7a4b"]);
    ctx.fillStyle = "rgba(60,44,26,0.22)";
    ctx.fillRect(96, 380, 1208, 5);
    chromeRect(ctx, 300, 344, 620, 12, 6);
    chromeRect(ctx, 196, 352, 26, 44, 6);
    ctx.strokeStyle = "#cbbfa8"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(208, 356); ctx.lineTo(150, 214); ctx.moveTo(220, 356); ctx.lineTo(178, 214); ctx.stroke();
    chromeRect(ctx, 138, 198, 24, 24, 12);
    chromeRect(ctx, 166, 198, 24, 24, 12);
    ctx.strokeStyle = "#b99a6d"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath(); ctx.ellipse(150, 268, 20, 44, 0.06, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(180, 276, 18, 40, -0.05, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(148, 264, 20, 44, 0.06, Math.PI * 0.9, Math.PI * 1.7); ctx.stroke();
    wood(ctx, 122, 330, 96, 24, 31, ["#d3b489", "#bf9d70", "#9c7a4b"]);
  }

  function drawCarriage(ctx) {
    const g = ctx.createRadialGradient(640, 372, 10, 640, 372, 300);
    g.addColorStop(0, "rgba(40,32,22,0.28)"); g.addColorStop(1, "rgba(40,32,22,0)");
    ctx.fillStyle = g; ctx.fillRect(340, 340, 600, 70);
    upholstery(ctx, 372, 316, 66, 34, 8, ["#efe8db", "#ddd3c0", "#c0b49e"]);
    upholstery(ctx, 436, 296, 440, 54, 10, ["#f2ece0", "#e0d6c3", "#c4b8a2"]);
    upholstery(ctx, 470, 240, 44, 60, 14, ["#f4eee3", "#e3d9c7", "#c8bca6"]);
    upholstery(ctx, 548, 240, 44, 60, 14, ["#f4eee3", "#e3d9c7", "#c8bca6"]);
    ctx.fillStyle = "rgba(70,56,36,0.18)";
    ctx.fillRect(436, 346, 440, 6);
  }

  function drawFootbar(ctx) {
    chromeStroke(ctx, (c) => { c.beginPath(); c.moveTo(1148, 352); c.bezierCurveTo(1148, 214, 1252, 214, 1252, 352); }, 18);
    ctx.save();
    ctx.strokeStyle = "#33363a"; ctx.lineWidth = 13; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(1170, 250); ctx.bezierCurveTo(1188, 228, 1214, 228, 1232, 250); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    chromeRect(ctx, 1140, 344, 20, 20, 6);
    chromeRect(ctx, 1242, 344, 20, 20, 6);
  }

  function buildReformerPart(part) {
    const c = surface(1400, 660);
    const ctx = c.getContext("2d");
    if (part === "frame") drawFrame(ctx);
    else if (part === "carriage") drawCarriage(ctx);
    else if (part === "footbar") drawFootbar(ctx);
    else if (part === "full") { drawFrame(ctx); for (const k of Object.keys(SPRING_KG)) coil(ctx, 436, SPRING_Y[k], 214, 366 + Object.keys(SPRING_KG).indexOf(k) * 5, 13, 5.2, SPRING_COLOR[k], 7); drawCarriage(ctx); drawFootbar(ctx); }
    else coil(ctx, 436, SPRING_Y[part], 214, 366 + Object.keys(SPRING_KG).indexOf(part) * 5, 13, 5.2, SPRING_COLOR[part], 7);
    return exportImage(c);
  }

  function buildBall() {
    const c = surface(620, 620);
    const ctx = c.getContext("2d");
    sphere(ctx, 310, 310, 268, "#dfe4d4", "#a7b199", "#65705c");
    ctx.save();
    ctx.beginPath(); ctx.arc(310, 310, 268, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = "rgba(88,96,78,0.32)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(58, 232); ctx.bezierCurveTo(180, 330, 440, 330, 562, 232); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(58, 392); ctx.bezierCurveTo(180, 296, 440, 296, 562, 392); ctx.stroke();
    ctx.fillStyle = "rgba(80,88,70,0.5)";
    ctx.beginPath(); ctx.ellipse(392, 208, 7, 5, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return exportImage(c);
  }

  function buildBlock() {
    const c = surface(680, 520);
    const ctx = c.getContext("2d");
    ctx.save(); rr(ctx, 96, 168, 400, 244, 22); ctx.clip();
    cork(ctx, 96, 168, 400, 244, 53);
    const g = ctx.createLinearGradient(96, 168, 496, 412);
    g.addColorStop(0, "rgba(255,255,255,0.22)"); g.addColorStop(0.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(70,50,26,0.24)");
    ctx.fillStyle = g; ctx.fillRect(96, 168, 400, 244);
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.moveTo(118, 168); ctx.lineTo(214, 106); ctx.lineTo(590, 106); ctx.lineTo(496, 168); ctx.closePath(); ctx.clip();
    cork(ctx, 96, 100, 520, 80, 59);
    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(96, 100, 520, 80);
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.moveTo(496, 168); ctx.lineTo(590, 106); ctx.lineTo(590, 340); ctx.lineTo(496, 412); ctx.closePath(); ctx.clip();
    cork(ctx, 480, 100, 130, 320, 61);
    ctx.fillStyle = "rgba(60,42,20,0.3)"; ctx.fillRect(480, 100, 130, 320);
    ctx.restore();
    return exportImage(c);
  }

  function buildSpring() {
    const c = surface(820, 320);
    const ctx = c.getContext("2d");
    chromeStroke(ctx, (x) => { x.beginPath(); x.arc(74, 160, 40, Math.PI * 0.42, Math.PI * 2.1); }, 15);
    chromeStroke(ctx, (x) => { x.beginPath(); x.arc(746, 160, 40, Math.PI * 1.1, Math.PI * 2.72); }, 15);
    const build = (x) => {
      x.beginPath();
      const steps = 15 * 20;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = 112 + t * 596;
        const py = 160 + Math.sin(t * 15 * Math.PI * 2) * 52;
        if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
    };
    ctx.save();
    ctx.translate(0, 5);
    build(ctx);
    ctx.strokeStyle = "rgba(30,32,34,0.26)"; ctx.lineWidth = 20; ctx.lineCap = "round"; ctx.stroke();
    ctx.restore();
    chromeStroke(ctx, build, 17);
    return exportImage(c);
  }



function write(name, buf) {
  const dest = path.join(outDir, name);
  fs.writeFileSync(dest, buf);
  console.log("wrote", path.relative(path.join(__dirname, ".."), dest), buf.length);
}

write("sheet.png", buildSheet());
write("reformer.png", buildReformerPart("full"));
write("lab-frame.png", buildReformerPart("frame"));
write("lab-carriage.png", buildReformerPart("carriage"));
write("lab-footbar.png", buildReformerPart("footbar"));
for (const k of Object.keys(SPRING_KG)) write(`lab-spring-${k}.png`, buildReformerPart(k));
write("ball.png", buildBall());
write("block.png", buildBlock());
write("spring.png", buildSpring());
