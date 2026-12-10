<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Boutique reformer Pilates. Six reformers, four teachers, one quiet room. Set your springs, choose a session, hold your spot.">
<meta name="theme-color" content="#ffffff">
<title>Pilates — Reformer studio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link id="font-css" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&display=block">
<style>
:root {
  --bg: #ffffff;
  --surface: #fbf9f5;
  --ink: #111111;
  --label: #6b6b63;
  --tile-bg: #e8e2d4;
  --hairline: #e8e4db;
  --hairline-strong: #cdc7ba;
  --bone: #f6f3ec;
  --bone-line: #dcd6c8;
  --spring-red: #a8503c;
  --spring-blue: #5c718f;
  --spring-green: #7d846b;
  --spring-yellow: #b28a4c;
  --ok: #6f7a5e;
  --warn: #b28a4c;
  --danger: #a8503c;
  --info: #5c718f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-wipe: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-close: cubic-bezier(0.7, 0, 0.84, 0);
  --s1: 8px; --s2: 13px; --s3: 21px; --s4: 34px; --s5: 55px; --s6: 89px; --s7: 144px;
  --t-micro: 11px; --t-small: 13px; --t-body: 15px;
  --t-lead: clamp(17px, 1.5vw, 21px);
  --t-h3: clamp(21px, 2.4vw, 34px);
  --t-h2: clamp(34px, 4.8vw, 55px);
  --t-display: clamp(44px, 7.4vw, 104px);
  --gutter: clamp(16px, 2.7778vw, 64px);
  --sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 78px; scrollbar-color: var(--hairline-strong) var(--bone); scrollbar-width: thin; }
html.menu-open, html.menu-open body { overflow: hidden; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-size: var(--t-body);
  overflow-x: clip;
  overscroll-behavior-y: none;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
::selection { background: var(--tile-bg); color: var(--ink); }
::-webkit-scrollbar { width: 11px; height: 11px; }
::-webkit-scrollbar-track { background: var(--bone); }
::-webkit-scrollbar-thumb { background: var(--hairline-strong); border: 3px solid var(--bone); }
::-webkit-scrollbar-thumb:hover { background: var(--label); }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
input { font: inherit; color: inherit; }
figure, h2, h3, h4, p, dl, dd, dt { margin: 0; }
img { display: block; }
:focus-visible { outline: 1px solid var(--ink); outline-offset: 4px; }
.sr-only {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0;
}
.skip {
  position: fixed; top: 10px; left: 10px; z-index: 90;
  background: var(--ink); color: #fff; padding: 10px 16px;
  font: 500 var(--t-small)/1 var(--sans);
  transform: translateY(-160%);
  transition: transform 0.4s var(--ease);
}
.skip:focus { transform: none; }

.site-head {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 60;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--s3);
  padding-inline: var(--gutter);
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(14px) saturate(1.5);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  border-bottom: 1px solid var(--hairline);
  transform: translateY(-100%);
  transition: transform 0.6s var(--ease);
}
.site-head.show { transform: translateY(0); }
.menu-open .site-head { background: var(--bg); border-bottom-color: transparent; }
.brand { font: 600 var(--t-small)/1 var(--sans); letter-spacing: -0.01em; }
#head-section {
  font: 500 var(--t-micro)/1 var(--sans);
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--label);
  white-space: nowrap;
}
#head-section.swap { animation: swapIn 0.5s var(--ease); }
@keyframes swapIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
#burger { width: 40px; height: 40px; display: grid; place-content: center; margin-right: -10px; }
.b-line { display: block; width: 20px; height: 1.5px; background: var(--ink); transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1); }
.b-line + .b-line { margin-top: 5px; }
.menu-open .b-line:first-child { transform: translateY(3.25px) rotate(45deg); }
.menu-open .b-line:last-child { transform: translateY(-3.25px) rotate(-45deg); }
.head-progress {
  position: absolute; left: 0; bottom: -1px; height: 1px; width: 100%;
  background: var(--ink); transform: scaleX(0); transform-origin: left;
}

#menu {
  position: fixed; inset: 0; z-index: 50;
  background: var(--bg);
  clip-path: inset(0 0 100% 0);
  visibility: hidden; pointer-events: none; overflow-y: auto;
  transition: clip-path 0.5s var(--ease-close), visibility 0s 0.5s;
}
.menu-open #menu {
  clip-path: inset(0 0 0% 0); visibility: visible; pointer-events: auto;
  transition: clip-path 0.85s var(--ease-wipe), visibility 0s 0s;
}
.menu-inner {
  min-height: 100%;
  padding: 92px var(--gutter) 40px;
  display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: var(--s5);
  align-content: start;
  transform: translateY(-2.5%);
  transition: transform 0.5s var(--ease-close);
}
.menu-open .menu-inner { transform: none; transition: transform 0.95s var(--ease-wipe); }
.menu-link { position: relative; display: block; overflow: hidden; }
.menu-link::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--hairline);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.35s var(--ease-close);
}
.menu-open .menu-link::before { transform: scaleX(1); transition: transform 0.9s var(--ease-wipe) calc(0.08s + var(--i) * 0.045s); }
.ml-in {
  display: flex; align-items: baseline; gap: var(--s3); padding: 15px 0 17px;
  transform: translateY(115%);
  transition: transform 0.4s var(--ease-close) calc(var(--ri) * 0.025s);
}
.menu-open .ml-in { transform: none; transition: transform 0.9s var(--ease-wipe) calc(0.13s + var(--i) * 0.045s); }
.ml-index { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; color: var(--label); }
.ml-text {
  font: 600 clamp(30px, 5vw, 60px)/1.06 var(--sans); letter-spacing: -0.035em; color: var(--label);
  transition: transform 0.45s var(--ease), color 0.3s var(--ease);
}
.menu-link:hover .ml-text, .menu-link.active .ml-text { color: var(--ink); }
.menu-link:hover .ml-text { transform: translateX(12px); }
.menu-meta {
  display: grid; gap: var(--s4); align-content: start; padding-top: 18px;
  opacity: 0; transform: translateY(14px);
  transition: opacity 0.3s var(--ease-close), transform 0.3s var(--ease-close);
}
.menu-open .menu-meta { opacity: 1; transform: none; transition: opacity 0.8s var(--ease-wipe) 0.42s, transform 0.8s var(--ease-wipe) 0.42s; }
.menu-meta h3 { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; text-transform: uppercase; color: var(--label); margin-bottom: var(--s2); }
.menu-meta p, .menu-meta a { display: block; font: 400 var(--t-small)/2 var(--sans); color: var(--ink); width: fit-content; }
.menu-meta a { border-bottom: 1px solid transparent; transition: border-color 0.3s var(--ease); }
.menu-meta a:hover { border-color: var(--ink); }

.rail {
  position: fixed; right: calc(var(--gutter) * 0.55); top: 50%; transform: translateY(-50%);
  z-index: 40; display: grid; gap: 15px;
  opacity: 0; pointer-events: none; transition: opacity 0.6s var(--ease);
}
.rail.show { opacity: 1; pointer-events: auto; }
.rail a { display: flex; align-items: center; justify-content: flex-end; gap: 10px; }
.rail .lbl {
  font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.14em; text-transform: uppercase; color: var(--label);
  opacity: 0; transform: translateX(6px); transition: opacity 0.4s var(--ease), transform 0.4s var(--ease);
}
.rail i { display: block; width: 14px; height: 1px; background: var(--hairline-strong); transition: width 0.45s var(--ease), background 0.35s var(--ease); }
.rail a:hover .lbl, .rail a.active .lbl { opacity: 1; transform: none; }
.rail a:hover i { background: var(--label); }
.rail a.active i { width: 30px; background: var(--ink); }

#stage { position: relative; width: 100%; height: 100vh; height: 100svh; overflow: hidden; touch-action: pan-y; background: var(--bg); }
#orbit { position: absolute; inset: 0; z-index: 1; }
.tile {
  position: absolute; top: 0; left: 0; opacity: 0;
  background-color: var(--tile-bg); background-repeat: no-repeat; background-size: 300% 300%;
  offset-path: var(--path); offset-rotate: auto;
  will-change: offset-distance, opacity;
}
.has-sheet .tile, .has-sheet .plate, .has-sheet .peek { background-image: var(--sheet); }
#fade {
  position: absolute; left: 0; right: 0; bottom: 0; height: 46%; z-index: 2; pointer-events: none;
  background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 38%, rgba(255,255,255,0.88) 66%, #ffffff 100%);
}
#word-layer { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
#word { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
#word text { font-family: var(--sans); font-weight: 600; letter-spacing: -0.035em; fill: var(--ink); }
#label { position: absolute; font: 500 12px/1 var(--sans); letter-spacing: 0.16em; text-transform: uppercase; white-space: nowrap; color: var(--label); }
#cue {
  position: absolute; z-index: 3; right: var(--gutter); bottom: 18px;
  font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; text-transform: uppercase; color: var(--label);
  pointer-events: none; transition: opacity 0.5s var(--ease);
}
#cue.gone { opacity: 0; }
#word, #label { opacity: 0; transform: translateY(14px); }
.ready #word { animation: rise 1s var(--ease) 0.7s both; }
.ready #label { animation: rise 1s var(--ease) 0.82s both; }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

.section { padding: clamp(89px, 12vh, 144px) var(--gutter); scroll-margin-top: 78px; }
.g12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--s4) var(--s3); }
.kicker { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; text-transform: uppercase; color: var(--label); margin-bottom: var(--s3); }
.statement { font: 600 var(--t-display)/1.02 var(--sans); letter-spacing: -0.038em; max-width: 15ch; }
.statement em, .h2 em { font-style: normal; font-weight: 300; }
.h2 { font: 600 var(--t-h2)/1.04 var(--sans); letter-spacing: -0.034em; max-width: 20ch; }
.h3 { font: 600 var(--t-h3)/1.12 var(--sans); letter-spacing: -0.028em; }
.lead { font: 300 var(--t-lead)/1.6 var(--sans); letter-spacing: -0.015em; color: var(--ink); }
.body { font: 400 var(--t-body)/1.75 var(--sans); color: var(--label); max-width: 54ch; }
.micro { font: 500 var(--t-micro)/1.6 var(--sans); letter-spacing: 0.14em; text-transform: uppercase; color: var(--label); }
.section-head { align-items: end; margin-bottom: clamp(55px, 8vh, 89px); }
.section-head .h2 { grid-column: 1 / 8; }
.section-head .body { grid-column: 9 / 13; }
.rule { height: 1px; background: var(--hairline); transform: scaleX(0); transform-origin: left; transition: transform 1.1s var(--ease); }
.rule.is-in { transform: scaleX(1); }

.manifesto-track { height: 210vh; position: relative; }
.manifesto-stage {
  position: sticky; top: 0; height: 100vh; height: 100svh;
  display: grid; align-content: center;
  padding: 78px var(--gutter) var(--s5);
}
.manifesto-stage .statement { margin-bottom: var(--s5); }
#manifesto-lead { max-width: 30ch; }
#manifesto-lead .w { display: inline-block; opacity: 0.14; will-change: opacity; }
.manifesto-foot { display: flex; flex-wrap: wrap; gap: var(--s5); margin-top: var(--s5); opacity: 0; transform: translateY(12px); transition: opacity 0.8s var(--ease), transform 0.8s var(--ease); }
.manifesto-foot.on { opacity: 1; transform: none; }
.stat { display: grid; gap: 6px; }
.stat b { font: 600 var(--t-h3)/1 var(--sans); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.stat span { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.14em; text-transform: uppercase; color: var(--label); }

.rows { border-bottom: 1px solid var(--hairline); }
.row { border-top: 1px solid var(--hairline); }
.row-head { display: grid; grid-template-columns: 48px minmax(0, 1fr) auto 20px; gap: var(--s3); align-items: baseline; width: 100%; text-align: left; padding: 26px 0; }
.row-index { font: 500 var(--t-small)/1 var(--sans); color: var(--label); transition: color 0.3s var(--ease); }
.row-head:hover .row-index, .row.open .row-index { color: var(--ink); }
.row-title { font: 600 clamp(23px, 3vw, 42px)/1.08 var(--sans); letter-spacing: -0.03em; transition: transform 0.4s var(--ease); }
.row-head:hover .row-title { transform: translateX(5px); }
.row-meta { font: 400 var(--t-small)/1 var(--sans); color: var(--label); white-space: nowrap; }
.row-icon { position: relative; width: 12px; height: 12px; align-self: center; justify-self: end; }
.row-icon::before, .row-icon::after { content: ""; position: absolute; left: 0; top: 5.5px; width: 12px; height: 1px; background: var(--ink); transition: transform 0.5s var(--ease); }
.row-icon::after { transform: rotate(90deg); }
.row.open .row-icon::after { transform: rotate(0deg); }
.row-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.7s var(--ease); }
.row-panel-inner { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility 0s 0.7s; }
.row.open .row-panel { grid-template-rows: 1fr; }
.row.open .row-panel-inner { visibility: visible; transition-delay: 0s; }
.row-panel-content {
  padding: 0 0 var(--s4) 72px; display: grid; grid-template-columns: minmax(0, 46ch) auto; gap: var(--s4); align-items: start;
  opacity: 0; transform: translateY(8px); transition: opacity 0.6s var(--ease) 0.1s, transform 0.6s var(--ease) 0.1s;
}
.row.open .row-panel-content { opacity: 1; transform: none; }
.facts { display: flex; gap: var(--s4); }
.facts div { display: grid; gap: var(--s1); }
.facts dt { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.12em; text-transform: uppercase; color: var(--label); }
.facts dd { font: 500 var(--t-small)/1 var(--sans); color: var(--ink); }
.peek {
  position: fixed; top: 0; left: 0; z-index: 45; width: 230px; height: 165px;
  background-color: var(--tile-bg); background-size: 300% 300%; background-repeat: no-repeat;
  pointer-events: none; opacity: 0; will-change: transform, opacity;
}

.machine-track { height: 270vh; position: relative; }
.machine-stage {
  position: sticky; top: 0; height: 100vh; height: 100svh;
  display: grid; grid-template-columns: minmax(300px, 400px) minmax(0, 1fr); gap: clamp(34px, 5vw, 89px);
  align-items: center; padding: 78px var(--gutter) var(--s4); overflow: hidden;
}
.machine-copy .h2 { margin-bottom: clamp(34px, 5vh, 55px); }
.machine-annos { position: relative; padding-left: 28px; display: grid; gap: 26px; }
.machine-progress { position: absolute; left: 0; top: 4px; bottom: 4px; width: 1px; background: var(--hairline); }
.machine-progress span { position: absolute; inset: 0; background: var(--ink); transform: scaleY(0); transform-origin: top; }
.anno { opacity: 0.16; transform: translateY(10px); transition: opacity 0.7s var(--ease), transform 0.7s var(--ease); }
.anno.on { opacity: 1; transform: none; }
.anno-index { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; color: var(--label); display: block; margin-bottom: var(--s1); }
.anno h3 { font: 600 22px/1.15 var(--sans); letter-spacing: -0.024em; margin-bottom: var(--s1); }
.anno p { font: 400 var(--t-small)/1.7 var(--sans); color: var(--label); max-width: 40ch; }
.machine-cutout { perspective: 1300px; }
.cutout-wrap { transform-style: preserve-3d; will-change: transform; }
.cutout-img { width: 100%; height: auto; }
.contact-shadow { width: 74%; height: 26px; margin: -8px auto 0; background: radial-gradient(50% 50% at 50% 50%, rgba(17,17,17,0.13), rgba(17,17,17,0) 70%); }
.cutout-caption { margin-top: var(--s2); text-align: center; font: 500 var(--t-micro)/1.6 var(--sans); letter-spacing: 0.12em; text-transform: uppercase; color: var(--label); }

.lab-grid { align-items: start; }
.lab-view { grid-column: 1 / 8; }
.lab-panel { grid-column: 9 / 13; position: sticky; top: 96px; }
.lab-stage { position: relative; aspect-ratio: 1400 / 660; perspective: 1500px; touch-action: pan-y; cursor: grab; }
.lab-stage.dragging { cursor: grabbing; }
.lab-stack { position: absolute; inset: 0; transform-style: preserve-3d; will-change: transform; }
.lab-layer { position: absolute; inset: 0; width: 100%; height: auto; }
.lab-spring { transform-origin: 15.29% 50%; transition: opacity 0.4s var(--ease); }
.lab-footbar { transform-origin: 85.7% 53.3%; transition: transform 0.6s var(--ease); }
.lab-sheen {
  position: absolute; left: -50%; top: -50%; width: 200%; height: 200%;
  background: linear-gradient(90deg, rgba(255,255,255,0) 34%, rgba(255,255,255,0.62) 50%, rgba(120,102,74,0.22) 62%, rgba(255,255,255,0) 78%);
  mix-blend-mode: soft-light; pointer-events: none;
}
.lab-shadow { width: 66%; height: 24px; margin: -6px auto 0; background: radial-gradient(50% 50% at 50% 50%, rgba(17,17,17,0.14), rgba(17,17,17,0) 70%); }
.pacer { display: flex; align-items: center; gap: var(--s3); margin-top: var(--s4); }
.pacer-track { position: relative; flex: 1; height: 1px; background: var(--hairline); }
.pacer-dot { position: absolute; top: -3.5px; left: 0; width: 8px; height: 8px; border-radius: 50%; background: var(--ink); will-change: transform; }
.pacer-label { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; text-transform: uppercase; color: var(--label); min-width: 62px; }
.readouts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: var(--s4); border-top: 1px solid var(--hairline); }
.readout { padding: var(--s3) var(--s2) 0 0; }
.readout + .readout { padding-left: var(--s3); border-left: 1px solid var(--hairline); }
.readout b { display: block; font: 600 clamp(24px, 2.6vw, 34px)/1 var(--sans); letter-spacing: -0.032em; font-variant-numeric: tabular-nums; }
.readout span { display: block; margin-top: var(--s1); font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.13em; text-transform: uppercase; color: var(--label); }
.ctrl { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--s2); padding: var(--s2) 0; border-top: 1px solid var(--hairline); }
.ctrl-label { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.14em; text-transform: uppercase; color: var(--label); }
.ctrl-value { font: 500 var(--t-small)/1 var(--sans); font-variant-numeric: tabular-nums; }
.ctrl input[type="range"] { grid-column: 1 / -1; width: 100%; margin: 2px 0 0; height: 18px; background: none; -webkit-appearance: none; appearance: none; cursor: pointer; }
.ctrl input[type="range"]::-webkit-slider-runnable-track { height: 1px; background: var(--hairline-strong); }
.ctrl input[type="range"]::-moz-range-track { height: 1px; background: var(--hairline-strong); }
.ctrl input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 13px; height: 13px; margin-top: -6px; border-radius: 50%; background: var(--ink); transition: transform 0.25s var(--ease); }
.ctrl input[type="range"]::-moz-range-thumb { width: 13px; height: 13px; border: 0; border-radius: 50%; background: var(--ink); }
.ctrl input[type="range"]:hover::-webkit-slider-thumb { transform: scale(1.25); }
.springs { display: flex; flex-wrap: wrap; gap: var(--s2) var(--s3); grid-column: 1 / -1; }
.spring { display: inline-flex; align-items: center; gap: var(--s1); font: 500 var(--t-small)/1 var(--sans); color: var(--label); transition: color 0.3s var(--ease); }
.spring i { width: 10px; height: 10px; border-radius: 50%; border: 1px solid currentColor; transition: background 0.3s var(--ease), box-shadow 0.3s var(--ease); }
.spring[aria-pressed="true"] { color: var(--ink); }
.spring[aria-pressed="true"] i { background: var(--c); border-color: var(--c); }
.seg { display: flex; gap: var(--s3); }
.seg button { font: 500 var(--t-small)/1 var(--sans); color: var(--label); padding-bottom: 5px; border-bottom: 1px solid transparent; transition: color 0.3s var(--ease), border-color 0.3s var(--ease); }
.seg button[aria-pressed="true"] { color: var(--ink); border-bottom-color: var(--ink); }
.ctrl-actions { display: flex; gap: var(--s3); padding: var(--s3) 0; border-top: 1px solid var(--hairline); }
.link-btn { font: 500 var(--t-small)/1 var(--sans); color: var(--ink); padding-bottom: 5px; border-bottom: 1px solid var(--hairline-strong); transition: border-color 0.3s var(--ease), color 0.3s var(--ease); }
.link-btn:hover { border-bottom-color: var(--ink); }
.lab-cta { display: inline-flex; align-items: baseline; gap: 10px; margin-top: var(--s3); font: 500 var(--t-small)/1 var(--sans); border-bottom: 1px solid var(--ink); padding-bottom: 6px; }
.lab-cta .arrow { transition: transform 0.4s var(--ease); }
.lab-cta:hover .arrow { transform: translateX(4px); }
.lab-note { margin-top: var(--s2); font: 400 var(--t-small)/1.7 var(--sans); color: var(--label); }

.film-track { height: 240vh; position: relative; }
.film-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; display: grid; align-content: center; gap: var(--s4); padding-block: 78px var(--s4); }
.film-head { display: flex; justify-content: space-between; align-items: flex-end; gap: var(--s4); padding-inline: var(--gutter); }
.film-strip { display: flex; gap: var(--s3); padding-inline: var(--gutter); will-change: transform; }
.film-item { flex: 0 0 auto; width: 46vw; max-width: 640px; }
.film-item .plate { aspect-ratio: 4 / 3; }
.film-progress { margin-inline: var(--gutter); height: 1px; background: var(--hairline); position: relative; }
.film-progress span { position: absolute; inset: 0; background: var(--ink); transform: scaleX(0); transform-origin: left; }
.plate { width: 100%; background-color: var(--tile-bg); background-repeat: no-repeat; background-size: 300% 300%; }
figcaption { display: flex; justify-content: space-between; gap: var(--s2); margin-top: var(--s2); font: 500 var(--t-micro)/1.6 var(--sans); letter-spacing: 0.1em; text-transform: uppercase; color: var(--label); }
.objects { margin-top: clamp(89px, 12vh, 144px); padding-inline: var(--gutter); }
.objects-title { margin-bottom: clamp(34px, 6vh, 55px); }
.objects-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s4); }
.object { perspective: 900px; }
.object:nth-child(2) { margin-top: 48px; }
.object:nth-child(3) { margin-top: 96px; }
.object-tilt { transform-style: preserve-3d; will-change: transform; }
.object .cutout-img { height: 200px; width: auto; max-width: 100%; margin-inline: auto; object-fit: contain; }
.object .contact-shadow { width: 46%; height: 16px; margin-top: -6px; }
.object figcaption { justify-content: center; gap: var(--s2); }

.days { display: flex; flex-wrap: wrap; gap: var(--s3); border-bottom: 1px solid var(--hairline); padding-bottom: var(--s2); margin-bottom: var(--s4); }
.day-tab { font: 500 var(--t-small)/1 var(--sans); color: var(--label); padding-bottom: 7px; border-bottom: 1px solid transparent; transition: color 0.3s var(--ease), border-color 0.3s var(--ease); }
.day-tab[aria-selected="true"] { color: var(--ink); border-bottom-color: var(--ink); }
.schedule-grid { align-items: start; }
.sessions-col { grid-column: 1 / 8; }
.book-col { grid-column: 9 / 13; position: sticky; top: 96px; }
.sess { display: grid; grid-template-columns: 68px minmax(0, 1fr) auto; gap: var(--s3); align-items: baseline; width: 100%; text-align: left; padding: 18px 0; border-top: 1px solid var(--hairline); transition: padding-left 0.4s var(--ease); }
.sess:hover { padding-left: 6px; }
.sess[aria-pressed="true"] { padding-left: 10px; }
.sess-time { font: 500 var(--t-small)/1 var(--sans); color: var(--label); font-variant-numeric: tabular-nums; }
.sess-name { font: 600 clamp(18px, 1.8vw, 24px)/1.1 var(--sans); letter-spacing: -0.024em; }
.sess-teacher { display: block; margin-top: 6px; font: 400 var(--t-small)/1 var(--sans); color: var(--label); }
.sess-spots { display: inline-flex; align-items: center; gap: 7px; font: 500 var(--t-small)/1 var(--sans); color: var(--label); white-space: nowrap; }
.sess-spots i { width: 7px; height: 7px; border-radius: 50%; background: var(--tone); }
.sess[aria-pressed="true"] .sess-name { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; }
.rest-line { padding: 22px 0; border-top: 1px solid var(--hairline); font: 400 var(--t-body)/1.6 var(--sans); color: var(--label); }
.book-summary { font: 400 var(--t-small)/1.8 var(--sans); color: var(--label); padding-bottom: var(--s3); border-bottom: 1px solid var(--hairline); }
.book-summary b { display: block; font: 600 var(--t-h3)/1.15 var(--sans); letter-spacing: -0.028em; color: var(--ink); margin-bottom: 6px; }
.book-form { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.6s var(--ease); }
.book-form.open { grid-template-rows: 1fr; }
.book-form-inner { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility 0s 0.6s; }
.book-form.open .book-form-inner { visibility: visible; transition-delay: 0s; }
.field { display: grid; gap: 6px; padding-top: var(--s3); }
.field label { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.14em; text-transform: uppercase; color: var(--label); }
.field input { width: 100%; background: none; border: 0; border-bottom: 1px solid var(--hairline-strong); padding: 9px 0; font: 400 var(--t-body)/1.4 var(--sans); transition: border-color 0.3s var(--ease); }
.field input:focus { outline: none; border-bottom-color: var(--ink); }
.field input[aria-invalid="true"] { border-bottom-color: var(--danger); }
.field .err { font: 400 var(--t-small)/1.4 var(--sans); color: var(--danger); min-height: 18px; }
.book-submit { display: inline-flex; align-items: baseline; gap: 10px; margin-top: var(--s3); font: 500 var(--t-small)/1 var(--sans); border-bottom: 1px solid var(--ink); padding-bottom: 6px; }
.book-submit .arrow { transition: transform 0.4s var(--ease); }
.book-submit:hover .arrow { transform: translateX(4px); }
.book-status { display: flex; align-items: flex-start; gap: 10px; margin-top: var(--s3); font: 400 var(--t-small)/1.7 var(--sans); color: var(--ink); }
.book-status i { flex: 0 0 auto; width: 7px; height: 7px; border-radius: 50%; background: var(--ok); margin-top: 7px; }
.book-status.warn i { background: var(--warn); }
.holds { margin-top: var(--s4); border-top: 1px solid var(--hairline); }
.hold { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--s2); align-items: baseline; padding: var(--s2) 0; border-bottom: 1px solid var(--hairline); }
.hold p { font: 500 var(--t-small)/1.5 var(--sans); }
.hold span { display: block; font: 400 var(--t-micro)/1.6 var(--sans); letter-spacing: 0.1em; text-transform: uppercase; color: var(--label); }
.hold button { font: 400 var(--t-small)/1 var(--sans); color: var(--label); border-bottom: 1px solid transparent; transition: color 0.3s var(--ease), border-color 0.3s var(--ease); }
.hold button:hover { color: var(--danger); border-bottom-color: var(--danger); }

.band { background: var(--bone); }
.band .rows, .band .row, .band .tier { border-color: var(--bone-line); }
.band .seg button[aria-pressed="true"] { border-bottom-color: var(--ink); }
.tier { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--s3); align-items: baseline; padding: 26px 0; border-top: 1px solid var(--bone-line); }
.tier-name { font: 600 clamp(21px, 2.4vw, 32px)/1.1 var(--sans); letter-spacing: -0.03em; }
.tier-desc { font: 400 var(--t-small)/1.7 var(--sans); color: var(--label); margin-top: var(--s1); }
.tier-price { font: 600 clamp(28px, 3vw, 46px)/1 var(--sans); letter-spacing: -0.034em; font-variant-numeric: tabular-nums; }
.tier-unit { display: block; margin-top: 6px; text-align: right; font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.12em; text-transform: uppercase; color: var(--label); }
.cta { display: inline-flex; align-items: baseline; gap: 10px; margin-top: clamp(34px, 6vh, 55px); font: 500 var(--t-small)/1 var(--sans); border-bottom: 1px solid var(--ink); padding-bottom: 6px; transition: color 0.3s var(--ease), border-color 0.3s var(--ease); }
.cta .arrow { transition: transform 0.4s var(--ease); }
.cta:hover { color: var(--label); border-color: var(--label); }
.cta:hover .arrow { transform: translateX(4px); }
.band-note { margin-top: var(--s3); }

.site-foot { scroll-margin-top: 78px; }
.foot-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--s4); padding: clamp(89px, 12vh, 144px) var(--gutter) 0; border-top: 1px solid var(--hairline); }
.foot-col h3 { font: 500 var(--t-micro)/1 var(--sans); letter-spacing: 0.16em; text-transform: uppercase; color: var(--label); margin-bottom: var(--s3); }
.foot-col p, .foot-col a { display: block; font: 400 var(--t-small)/2.1 var(--sans); color: var(--ink); }
.foot-col a { width: fit-content; border-bottom: 1px solid transparent; transition: border-color 0.3s var(--ease); }
.foot-col a:hover { border-color: var(--ink); }
.studio-state { display: inline-flex; align-items: center; gap: var(--s1); font: 500 var(--t-small)/1.6 var(--sans); }
.studio-state i { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); }
.studio-state.closed i { background: var(--warn); }
#studio-clock { font-variant-numeric: tabular-nums; }
.foot-bar { display: flex; justify-content: space-between; gap: var(--s2); margin: clamp(72px, 10vh, 120px) var(--gutter) 0; padding: 22px 0; border-top: 1px solid var(--hairline); font: 400 var(--t-micro)/1.6 var(--sans); color: var(--label); }
.foot-bar a:hover { color: var(--ink); }
#foot-word { display: block; width: 100%; }
#foot-word text { font-family: var(--sans); font-weight: 600; letter-spacing: -0.035em; fill: var(--tile-bg); }

.js [data-reveal] { opacity: 0; transform: translateY(16px); transition: opacity 1s var(--ease) var(--rd, 0s), transform 1s var(--ease) var(--rd, 0s); }
.js [data-reveal="plate"] { transform: translateY(24px) scale(1.02); }
.js [data-reveal="lines"] { opacity: 1; transform: none; transition: none; }
.js [data-reveal].is-in { opacity: 1; transform: none; }
.line { display: block; overflow: hidden; padding-bottom: 0.1em; margin-bottom: -0.1em; }
.line > span { display: inline-block; transform: translateY(118%); transition: transform 1s var(--ease) var(--ld, 0s); }
.js [data-reveal].is-in .line > span, html:not(.js) .line > span { transform: translateY(0); }

@media (max-width: 1180px) { .rail { display: none; } }
@media (max-width: 960px) {
  .g12 { grid-template-columns: minmax(0, 1fr); gap: var(--s3); }
  .section-head .h2, .section-head .body, .lab-view, .lab-panel, .sessions-col, .book-col { grid-column: 1; }
  .lab-panel, .book-col { position: static; }
  .menu-inner { grid-template-columns: minmax(0, 1fr); gap: var(--s4); }
  .menu-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .machine-stage { grid-template-columns: minmax(0, 1fr); align-content: center; gap: var(--s3); }
  .machine-cutout { order: -1; max-width: 540px; }
  .machine-copy .h2 { margin-bottom: var(--s3); }
  .machine-annos { gap: var(--s2); }
  .anno p { max-width: none; }
  .foot-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 860px) {
  .manifesto-track { height: 180vh; }
  .film-track { height: auto; }
  .film-stage { position: relative; height: auto; overflow: visible; padding-block: clamp(89px, 12vh, 144px); }
  .film-strip { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s4); transform: none !important; }
  .film-item { width: auto; max-width: none; }
  .film-progress { display: none; }
  .objects-grid { grid-template-columns: minmax(0, 1fr); gap: var(--s5); }
  .object:nth-child(2), .object:nth-child(3) { margin-top: 0; }
  .row-panel-content { grid-template-columns: minmax(0, 1fr); gap: var(--s3); padding-left: 72px; }
  .peek { display: none; }
}
@media (max-width: 640px) {
  #head-section { display: none; }
  .row-head { grid-template-columns: 32px minmax(0, 1fr) 20px; gap: var(--s2); }
  .row-meta { grid-column: 2; grid-row: 2; }
  .row-panel-content { padding-left: 48px; }
  .facts { flex-wrap: wrap; gap: var(--s3); }
  .readouts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .readout:nth-child(3) { border-left: 0; padding-left: 0; }
  .readout:nth-child(n+3) { border-top: 1px solid var(--hairline); margin-top: var(--s3); padding-top: var(--s3); }
  .sess { grid-template-columns: 58px minmax(0, 1fr); }
  .sess-spots { grid-column: 2; }
  .tier { grid-template-columns: minmax(0, 1fr); gap: var(--s2); }
  .tier-unit { text-align: left; }
  .foot-grid { grid-template-columns: minmax(0, 1fr); gap: var(--s4); }
  .ml-in { padding: 12px 0 14px; gap: var(--s2); }
  .object .cutout-img { height: 170px; }
  .manifesto-foot { gap: var(--s4); }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  #word, #label, .ready #word, .ready #label { opacity: 1; transform: none; animation: none; }
  .site-head, .b-line, #menu, .menu-inner, .menu-link::before, .ml-in, .ml-text, .menu-meta,
  .row-panel, .row-panel-inner, .row-panel-content, .row-icon::after, .row-title, #cue, .anno,
  .cta .arrow, .book-form, .book-form-inner, .rule, .manifesto-foot, .sess, .lab-spring, .lab-footbar, .rail i, .rail .lbl { transition: none; }
  .js [data-reveal] { opacity: 1; transform: none; transition: none; }
  .line > span { transform: none; transition: none; }
  .rule { transform: scaleX(1); }
  .manifesto-track, .machine-track, .film-track { height: auto; }
  .manifesto-stage, .machine-stage, .film-stage { position: relative; height: auto; padding-block: clamp(89px, 12vh, 144px); }
  .machine-progress, .film-progress { display: none; }
  .anno, .manifesto-foot { opacity: 1; transform: none; }
  #manifesto-lead .w { opacity: 1 !important; }
  .film-strip { display: grid; grid-template-columns: minmax(0, 1fr); transform: none !important; }
  .film-item { width: auto; max-width: none; }
  .cutout-wrap, .object-parallax, .object-tilt, #word-layer, #orbit, .lab-stack, .lab-carriage, .lab-spring, .pacer-dot { transform: none !important; }
  .peek { display: none; }
}
</style>
</head>
<body>
<a class="skip" href="#manifesto">Skip to content</a>

<header class="site-head" id="site-head">
  <a class="brand" href="#stage">Reformer studio</a>
  <span id="head-section">00 — Studio</span>
  <button id="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu">
    <span class="b-line"></span><span class="b-line"></span>
  </button>
  <span class="head-progress" id="head-progress" aria-hidden="true"></span>
</header>

<div id="menu" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="menu-inner">
    <nav class="menu-nav" aria-label="Primary">
      <a class="menu-link" style="--i:0;--ri:7" href="#manifesto"><span class="ml-in"><span class="ml-index">01</span><span class="ml-text">Manifesto</span></span></a>
      <a class="menu-link" style="--i:1;--ri:6" href="#practice"><span class="ml-in"><span class="ml-index">02</span><span class="ml-text">Practice</span></span></a>
      <a class="menu-link" style="--i:2;--ri:5" href="#machine"><span class="ml-in"><span class="ml-index">03</span><span class="ml-text">The machine</span></span></a>
      <a class="menu-link" style="--i:3;--ri:4" href="#lab"><span class="ml-in"><span class="ml-index">04</span><span class="ml-text">Set the machine</span></span></a>
      <a class="menu-link" style="--i:4;--ri:3" href="#studio"><span class="ml-in"><span class="ml-index">05</span><span class="ml-text">Studio</span></span></a>
      <a class="menu-link" style="--i:5;--ri:2" href="#schedule"><span class="ml-in"><span class="ml-index">06</span><span class="ml-text">Schedule</span></span></a>
      <a class="menu-link" style="--i:6;--ri:1" href="#membership"><span class="ml-in"><span class="ml-index">07</span><span class="ml-text">Membership</span></span></a>
      <a class="menu-link" style="--i:7;--ri:0" href="#contact"><span class="ml-in"><span class="ml-index">08</span><span class="ml-text">Contact</span></span></a>
    </nav>
    <div class="menu-meta">
      <div><h3>Visit</h3><p>12 Linden Mews, Studio 2<br>By appointment only</p></div>
      <div><h3>Contact</h3><a href="mailto:hello@pilates.studio">hello@pilates.studio</a><a href="tel:+31202408812">+31 20 240 8812</a></div>
      <div><h3>Hours</h3><p>Mon–Fri 07:00–21:00<br>Sat 09:00–14:00</p></div>
    </div>
  </div>
</div>

<nav class="rail" id="rail" aria-label="Sections">
  <a href="#stage" data-rail="stage"><span class="lbl">Studio</span><i></i></a>
  <a href="#manifesto" data-rail="manifesto"><span class="lbl">Manifesto</span><i></i></a>
  <a href="#practice" data-rail="practice"><span class="lbl">Practice</span><i></i></a>
  <a href="#machine" data-rail="machine"><span class="lbl">Machine</span><i></i></a>
  <a href="#lab" data-rail="lab"><span class="lbl">Set up</span><i></i></a>
  <a href="#studio" data-rail="studio"><span class="lbl">Rooms</span><i></i></a>
  <a href="#schedule" data-rail="schedule"><span class="lbl">Schedule</span><i></i></a>
  <a href="#membership" data-rail="membership"><span class="lbl">Membership</span><i></i></a>
  <a href="#contact" data-rail="contact"><span class="lbl">Contact</span><i></i></a>
</nav>

<main id="main">
  <section id="stage" aria-label="Pilates, reformer studio" data-nav="00 — Studio">
    <h1 class="sr-only">Pilates — Reformer studio</h1>
    <div id="orbit" aria-hidden="true"></div>
    <div id="fade" aria-hidden="true"></div>
    <div id="word-layer" aria-hidden="true">
      <svg id="word" preserveAspectRatio="none"><text id="word-text" x="0" y="0">Pilates</text></svg>
      <p id="label">Reformer studio</p>
    </div>
    <p id="cue" aria-hidden="true">Scroll</p>
  </section>

  <section id="manifesto" aria-label="Manifesto" data-nav="01 — Manifesto">
    <div class="manifesto-track" id="manifesto-track">
      <div class="manifesto-stage">
        <p class="kicker">01 — Manifesto</p>
        <h2 class="statement">Strength,<br>without the <em>noise.</em></h2>
        <p class="lead" id="manifesto-lead">We are a small studio with six reformers and four teachers. No mirrors to perform for, no music to keep up with. Sessions are taught at the pace of your breath, so the work stays precise long after you leave the room.</p>
        <div class="manifesto-foot" id="manifesto-foot">
          <div class="stat"><b data-count="6">6</b><span>Reformers</span></div>
          <div class="stat"><b data-count="4">4</b><span>Teachers</span></div>
          <div class="stat"><b data-count="6">6</b><span>Max group</span></div>
          <div class="stat"><b>2019</b><span>Since</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="practice" aria-label="Practice" data-nav="02 — Practice">
    <p class="kicker" data-reveal>02 — Practice</p>
    <div class="g12 section-head">
      <h2 class="h2" data-reveal="lines"><span class="line"><span>Five ways</span></span><span class="line"><span><em>in.</em></span></span></h2>
      <p class="body" data-reveal>Every session is taught, not streamed. Groups never exceed six; the springs are set to your body, not the room's.</p>
    </div>
    <div class="rows" data-stagger>
      <div class="row" data-reveal data-peek="0">
        <h3><button class="row-head" aria-expanded="false" aria-controls="panel-1" id="head-1">
          <span class="row-index">01</span><span class="row-title">Reformer Flow</span><span class="row-meta">50 min · All levels</span><span class="row-icon" aria-hidden="true"></span>
        </button></h3>
        <div class="row-panel" id="panel-1" role="region" aria-labelledby="head-1"><div class="row-panel-inner"><div class="row-panel-content">
          <p class="body">A continuous sequence on the carriage. Footwork into straps, straps into long spine, breath holding the seams together. You leave taller than you arrived.</p>
          <dl class="facts"><div><dt>Duration</dt><dd>50 min</dd></div><div><dt>Level</dt><dd>All</dd></div><div><dt>Intensity</dt><dd>Moderate</dd></div></dl>
        </div></div></div>
      </div>
      <div class="row" data-reveal data-peek="2">
        <h3><button class="row-head" aria-expanded="false" aria-controls="panel-2" id="head-2">
          <span class="row-index">02</span><span class="row-title">Foundations</span><span class="row-meta">50 min · Beginner</span><span class="row-icon" aria-hidden="true"></span>
        </button></h3>
        <div class="row-panel" id="panel-2" role="region" aria-labelledby="head-2"><div class="row-panel-inner"><div class="row-panel-content">
          <p class="body">The first four weeks, distilled. Footwork, straps, breath, and the vocabulary of the machine. Groups of four, so nothing is missed.</p>
          <dl class="facts"><div><dt>Duration</dt><dd>50 min</dd></div><div><dt>Level</dt><dd>Beginner</dd></div><div><dt>Intensity</dt><dd>Low</dd></div></dl>
        </div></div></div>
      </div>
      <div class="row" data-reveal data-peek="3">
        <h3><button class="row-head" aria-expanded="false" aria-controls="panel-3" id="head-3">
          <span class="row-index">03</span><span class="row-title">Mat &amp; Breath</span><span class="row-meta">45 min · All levels</span><span class="row-icon" aria-hidden="true"></span>
        </button></h3>
        <div class="row-panel" id="panel-3" role="region" aria-labelledby="head-3"><div class="row-panel-inner"><div class="row-panel-content">
          <p class="body">The original method, on the floor. Slow control work with long exhales. Nothing to hold on to but yourself.</p>
          <dl class="facts"><div><dt>Duration</dt><dd>45 min</dd></div><div><dt>Level</dt><dd>All</dd></div><div><dt>Intensity</dt><dd>Low</dd></div></dl>
        </div></div></div>
      </div>
      <div class="row" data-reveal data-peek="4">
        <h3><button class="row-head" aria-expanded="false" aria-controls="panel-4" id="head-4">
          <span class="row-index">04</span><span class="row-title">Prenatal</span><span class="row-meta">45 min · By trimester</span><span class="row-icon" aria-hidden="true"></span>
        </button></h3>
        <div class="row-panel" id="panel-4" role="region" aria-labelledby="head-4"><div class="row-panel-inner"><div class="row-panel-content">
          <p class="body">Side-lying and supported sequences, adapted week by week. Cleared by your midwife, shaped by ours.</p>
          <dl class="facts"><div><dt>Duration</dt><dd>45 min</dd></div><div><dt>Level</dt><dd>Adapted</dd></div><div><dt>Intensity</dt><dd>Low</dd></div></dl>
        </div></div></div>
      </div>
      <div class="row" data-reveal data-peek="6">
        <h3><button class="row-head" aria-expanded="false" aria-controls="panel-5" id="head-5">
          <span class="row-index">05</span><span class="row-title">Private 1:1</span><span class="row-meta">55 min · Any level</span><span class="row-icon" aria-hidden="true"></span>
        </button></h3>
        <div class="row-panel" id="panel-5" role="region" aria-labelledby="head-5"><div class="row-panel-inner"><div class="row-panel-content">
          <p class="body">One teacher, one carriage, one hour that belongs to you. Programming for injury, sport, or simple attention.</p>
          <dl class="facts"><div><dt>Duration</dt><dd>55 min</dd></div><div><dt>Level</dt><dd>Any</dd></div><div><dt>Intensity</dt><dd>Set by you</dd></div></dl>
        </div></div></div>
      </div>
    </div>
  </section>

  <section id="machine" aria-label="The machine" data-nav="03 — The machine">
    <div class="machine-track" id="machine-track">
      <div class="machine-stage">
        <div class="machine-copy">
          <p class="kicker">03 — The machine</p>
          <h2 class="h2">The reformer, <em>explained.</em></h2>
          <div class="machine-annos">
            <div class="machine-progress" aria-hidden="true"><span id="machine-progress-bar"></span></div>
            <div class="anno" id="anno-1"><span class="anno-index">01</span><h3>The carriage</h3><p>A moving floor. Every press asks for balance before force; nothing on it is passive.</p></div>
            <div class="anno" id="anno-2"><span class="anno-index">02</span><h3>The springs</h3><p>Four tensions, colour-coded from 5 to 25 kg. Resistance is chosen for your body, never for the room.</p></div>
            <div class="anno" id="anno-3"><span class="anno-index">03</span><h3>The footbar</h3><p>The first point of reference. Every session begins here — feet grounded, spine long.</p></div>
          </div>
        </div>
        <figure class="machine-cutout">
          <div class="cutout-wrap" id="machine-cutout"><img class="cutout-img" id="img-reformer" alt="Studio reformer in oak, leather and brushed steel" decoding="async"></div>
          <div class="contact-shadow" aria-hidden="true"></div>
          <figcaption class="cutout-caption">Studio reformer — oak, leather, steel</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" id="lab" aria-label="Set the machine" data-nav="04 — Set up">
    <p class="kicker" data-reveal>04 — Set the machine</p>
    <div class="g12 section-head">
      <h2 class="h2" data-reveal="lines"><span class="line"><span>Build the</span></span><span class="line"><span>hour <em>yourself.</em></span></span></h2>
      <p class="body" data-reveal>Drag the machine to turn it. Choose springs, travel and tempo — the carriage answers immediately. Send us the setup and we will have it waiting.</p>
    </div>
    <div class="g12 lab-grid">
      <div class="lab-view" data-reveal>
        <div class="lab-stage" id="lab-stage" role="img" aria-label="Interactive reformer. Drag horizontally to turn it.">
          <div class="lab-stack" id="lab-stack">
            <img class="lab-layer" id="lab-frame" alt="" aria-hidden="true" decoding="async">
            <img class="lab-layer lab-spring" id="lab-spring-red" alt="" aria-hidden="true" decoding="async">
            <img class="lab-layer lab-spring" id="lab-spring-blue" alt="" aria-hidden="true" decoding="async">
            <img class="lab-layer lab-spring" id="lab-spring-green" alt="" aria-hidden="true" decoding="async">
            <img class="lab-layer lab-spring" id="lab-spring-yellow" alt="" aria-hidden="true" decoding="async">
            <img class="lab-layer lab-carriage" id="lab-carriage" alt="" aria-hidden="true" decoding="async">
            <img class="lab-layer lab-footbar" id="lab-footbar" alt="" aria-hidden="true" decoding="async">
            <div class="lab-sheen" id="lab-sheen" aria-hidden="true"></div>
          </div>
        </div>
        <div class="lab-shadow" aria-hidden="true"></div>
        <div class="pacer">
          <span class="pacer-label" id="pacer-label">Inhale</span>
          <span class="pacer-track"><span class="pacer-dot" id="pacer-dot"></span></span>
          <button class="link-btn" id="pacer-toggle" aria-pressed="true">Pause</button>
        </div>
        <div class="readouts">
          <div class="readout"><b id="out-resistance">43</b><span>kg resistance</span></div>
          <div class="readout"><b id="out-travel">62%</b><span>Carriage travel</span></div>
          <div class="readout"><b id="out-tempo">6.0s</b><span>Per repetition</span></div>
          <div class="readout"><b id="out-reps">500</b><span>Reps in session</span></div>
        </div>
      </div>
      <div class="lab-panel" data-reveal>
        <div class="ctrl">
          <span class="ctrl-label">Springs</span><span class="ctrl-value" id="spring-count">2 of 4</span>
          <div class="springs" id="springs">
            <button class="spring" data-spring="red" style="--c:#a8503c" aria-pressed="true"><i aria-hidden="true"></i>Red 25</button>
            <button class="spring" data-spring="blue" style="--c:#5c718f" aria-pressed="true"><i aria-hidden="true"></i>Blue 18</button>
            <button class="spring" data-spring="green" style="--c:#7d846b" aria-pressed="false"><i aria-hidden="true"></i>Green 12</button>
            <button class="spring" data-spring="yellow" style="--c:#b28a4c" aria-pressed="false"><i aria-hidden="true"></i>Yellow 5</button>
          </div>
        </div>
        <div class="ctrl">
          <label class="ctrl-label" for="in-travel">Carriage travel</label><span class="ctrl-value" id="val-travel">62%</span>
          <input id="in-travel" type="range" min="20" max="100" step="1" value="62">
        </div>
        <div class="ctrl">
          <span class="ctrl-label">Footbar</span>
          <div class="seg" id="seg-footbar" role="group" aria-label="Footbar height">
            <button data-foot="0" aria-pressed="false">Low</button>
            <button data-foot="1" aria-pressed="true">Mid</button>
            <button data-foot="2" aria-pressed="false">High</button>
          </div>
        </div>
        <div class="ctrl">
          <label class="ctrl-label" for="in-tempo">Tempo</label><span class="ctrl-value" id="val-tempo">6.0 s</span>
          <input id="in-tempo" type="range" min="3" max="10" step="0.5" value="6">
        </div>
        <div class="ctrl">
          <span class="ctrl-label">Session</span>
          <div class="seg" id="seg-length" role="group" aria-label="Session length">
            <button data-len="25" aria-pressed="false">25</button>
            <button data-len="50" aria-pressed="true">50</button>
            <button data-len="75" aria-pressed="false">75</button>
          </div>
        </div>
        <div class="ctrl">
          <label class="ctrl-label" for="in-light">Light</label><span class="ctrl-value" id="val-light">135°</span>
          <input id="in-light" type="range" min="0" max="360" step="1" value="135">
        </div>
        <div class="ctrl">
          <label class="ctrl-label" for="in-view">View angle</label><span class="ctrl-value" id="val-view">-8°</span>
          <input id="in-view" type="range" min="-30" max="30" step="1" value="-8">
        </div>
        <div class="ctrl">
          <label class="ctrl-label" for="in-distance">Distance</label><span class="ctrl-value" id="val-distance">100%</span>
          <input id="in-distance" type="range" min="82" max="118" step="1" value="100">
        </div>
        <div class="ctrl-actions">
          <button class="link-btn" id="lab-reset">Reset</button>
          <button class="link-btn" id="lab-random">Randomise</button>
        </div>
        <a class="lab-cta" id="lab-cta" href="mailto:hello@pilates.studio?subject=Reformer%20setup">Send this setup<span class="arrow" aria-hidden="true">→</span></a>
        <p class="lab-note" id="lab-note">Two springs, mid footbar — a balanced starting hour.</p>
      </div>
    </div>
  </section>

  <section id="studio" aria-label="Studio" data-nav="05 — Rooms">
    <div class="film-track" id="film-track">
      <div class="film-stage">
        <div class="film-head">
          <div>
            <p class="kicker">05 — Studio</p>
            <h2 class="h2">A room that asks <em>nothing</em> of you.</h2>
          </div>
          <p class="micro" id="film-counter">01 / 04</p>
        </div>
        <div class="film-strip" id="film-strip">
          <figure class="film-item"><div class="plate" data-cell="8" role="img" aria-label="Sunlit studio with travertine and linen drapery"></div><figcaption><span>The room, 09:40</span><span>Fig. 01</span></figcaption></figure>
          <figure class="film-item"><div class="plate" data-cell="0" role="img" aria-label="Oak reformer carriage in morning light"></div><figcaption><span>Carriage — oak, leather</span><span>Fig. 02</span></figcaption></figure>
          <figure class="film-item"><div class="plate" data-cell="6" role="img" aria-label="Brushed steel springs in parallel"></div><figcaption><span>Springs — brushed steel</span><span>Fig. 03</span></figcaption></figure>
          <figure class="film-item"><div class="plate" data-cell="1" role="img" aria-label="Cream cotton loops and leather straps"></div><figcaption><span>Loops — cotton, leather</span><span>Fig. 04</span></figcaption></figure>
        </div>
        <div class="film-progress" aria-hidden="true"><span id="film-bar"></span></div>
      </div>
    </div>
    <div class="objects" id="objects">
      <h3 class="h3 objects-title" data-reveal>The objects</h3>
      <div class="objects-grid" data-stagger>
        <figure class="object" data-speed="0.06" data-reveal>
          <div class="object-parallax"><div class="object-tilt"><img class="cutout-img" id="img-ball" alt="Sage mini Pilates ball" decoding="async"></div><div class="contact-shadow" aria-hidden="true"></div></div>
          <figcaption><span>Mini ball — sage</span><span>Fig. 05</span></figcaption>
        </figure>
        <figure class="object" data-speed="-0.05" data-reveal>
          <div class="object-parallax"><div class="object-tilt"><img class="cutout-img" id="img-block" alt="Raw cork Pilates block" decoding="async"></div><div class="contact-shadow" aria-hidden="true"></div></div>
          <figcaption><span>Block — raw cork</span><span>Fig. 06</span></figcaption>
        </figure>
        <figure class="object" data-speed="0.08" data-reveal>
          <div class="object-parallax"><div class="object-tilt"><img class="cutout-img" id="img-spring" alt="Brushed steel reformer spring" decoding="async"></div><div class="contact-shadow" aria-hidden="true"></div></div>
          <figcaption><span>Spring — medium</span><span>Fig. 07</span></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" id="schedule" aria-label="Schedule" data-nav="06 — Schedule">
    <p class="kicker" data-reveal>06 — Schedule</p>
    <div class="g12 section-head">
      <h2 class="h2" data-reveal="lines"><span class="line"><span>The week,</span></span><span class="line"><span><em>unhurried.</em></span></span></h2>
      <p class="body" data-reveal>Groups of six. Pick a day, choose a session, hold your spot — we confirm by email within the hour.</p>
    </div>
    <div class="days" id="days" role="tablist" aria-label="Day of the week"></div>
    <div class="g12 schedule-grid">
      <div class="sessions-col" id="sessions" role="tabpanel" aria-live="polite"></div>
      <div class="book-col">
        <div class="book-summary" id="book-summary">Select a session to hold a spot.</div>
        <form class="book-form" id="book-form" novalidate>
          <div class="book-form-inner">
            <div class="field">
              <label for="book-name">Name</label>
              <input id="book-name" name="name" type="text" autocomplete="name" placeholder="Your name">
              <span class="err" id="err-name"></span>
            </div>
            <div class="field">
              <label for="book-email">Email</label>
              <input id="book-email" name="email" type="email" autocomplete="email" placeholder="you@example.com">
              <span class="err" id="err-email"></span>
            </div>
            <button class="book-submit" type="submit" id="book-submit">Hold my spot<span class="arrow" aria-hidden="true">→</span></button>
          </div>
        </form>
        <div class="book-status" id="book-status" hidden><i aria-hidden="true"></i><span id="book-status-text"></span><button class="link-btn" id="book-undo" type="button">Undo</button></div>
        <div class="holds" id="holds" hidden></div>
      </div>
    </div>
  </section>

  <section class="section band" id="membership" aria-label="Membership" data-nav="07 — Membership">
    <p class="kicker" data-reveal>07 — Membership</p>
    <div class="g12 section-head">
      <h2 class="h2" data-reveal="lines"><span class="line"><span>Begin</span></span><span class="line"><span><em>quietly.</em></span></span></h2>
      <div data-reveal>
        <div class="seg" id="seg-billing" role="group" aria-label="Billing">
          <button data-billing="monthly" aria-pressed="true">Monthly</button>
          <button data-billing="pack" aria-pressed="false">Ten sessions</button>
        </div>
        <p class="body" style="margin-top:21px">Every path starts with a conversation and a single session.</p>
      </div>
    </div>
    <div class="rows" data-stagger>
      <div class="tier" data-reveal>
        <div><p class="tier-name">Intro</p><p class="tier-desc">First three sessions, within one week</p></div>
        <div><span class="tier-price" data-monthly="45" data-pack="45">€45</span><span class="tier-unit" data-unit-monthly="one week" data-unit-pack="one week">one week</span></div>
      </div>
      <div class="tier" data-reveal>
        <div><p class="tier-name">Groups</p><p class="tier-desc" data-desc-monthly="Unlimited groups, pause anytime" data-desc-pack="Ten group sessions, valid three months">Unlimited groups, pause anytime</p></div>
        <div><span class="tier-price" data-monthly="180" data-pack="165">€180</span><span class="tier-unit" data-unit-monthly="per month" data-unit-pack="ten sessions">per month</span></div>
      </div>
      <div class="tier" data-reveal>
        <div><p class="tier-name">Private</p><p class="tier-desc" data-desc-monthly="One teacher, one hour" data-desc-pack="Ten private hours, scheduled together">One teacher, one hour</p></div>
        <div><span class="tier-price" data-monthly="90" data-pack="810">€90</span><span class="tier-unit" data-unit-monthly="per session" data-unit-pack="ten sessions">per session</span></div>
      </div>
    </div>
    <a class="cta" href="mailto:hello@pilates.studio?subject=Intro%20session" data-reveal>Reserve an intro<span class="arrow" aria-hidden="true">→</span></a>
    <p class="body band-note" data-reveal>No contracts. No joining fee. Cancel with a day's notice.</p>
  </section>
</main>

<footer class="site-foot" id="contact" data-nav="08 — Contact">
  <h2 class="sr-only">Contact</h2>
  <div class="foot-grid" data-stagger>
    <div class="foot-col" data-reveal><h3>Visit</h3><p>12 Linden Mews, Studio 2<br>By appointment only</p></div>
    <div class="foot-col" data-reveal><h3>Contact</h3><a href="mailto:hello@pilates.studio">hello@pilates.studio</a><a href="tel:+31202408812">+31 20 240 8812</a></div>
    <div class="foot-col" data-reveal><h3>Hours</h3><p>Mon–Fri 07:00–21:00<br>Sat 09:00–14:00<br>Sun Closed</p></div>
    <div class="foot-col" data-reveal><h3>Studio now</h3><p><span class="studio-state" id="studio-state"><i aria-hidden="true"></i><span id="studio-state-text">Open</span></span><br><span id="studio-clock">--:--</span> local time</p></div>
  </div>
  <div class="foot-bar"><span>© 2026 Pilates — Reformer studio</span><a href="#stage">Back to top</a></div>
  <svg id="foot-word" aria-hidden="true" preserveAspectRatio="none"><text id="foot-word-text" x="0" y="0">Pilates</text></svg>
</footer>

<div class="peek" id="peek" aria-hidden="true"></div>

<script>
(() => {
  "use strict";

  const TILE_COUNT = 34;
  const CELL_ORDER = [0, 4, 2, 6, 1, 8, 3, 7, 5];
  const SEGMENTS = 48;
  const ANGLE = Math.PI * 6;
  const SHRINK = 0.95;
  const DRIFT_PER_MS = 0.001;
  const PUSH_PER_PX = 0.0043;
  const PUSH_TAU_MS = 110;
  const FRAME_CAP_MS = 40;
  const INTRO_STAGGER_MS = 1100;
  const INTRO_DURATION_MS = 850;
  const INTRO_GLIDE = 2.4;
  const SPACING = 100 / TILE_COUNT;
  const ANNO_THRESHOLDS = [0.1, 0.4, 0.68];
  const SPRING_KG = { red: 25, blue: 18, green: 12, yellow: 5 };
  const SPRING_COLOR = { red: "#a8503c", blue: "#5c718f", green: "#7d846b", yellow: "#b28a4c" };
  const SPRING_Y = { red: 318, blue: 330, green: 342, yellow: 354 };
  const LAB_DEFAULTS = { red: true, blue: true, green: false, yellow: false, travel: 62, foot: 1, tempo: 6, length: 50, light: 135, view: -8, distance: 100 };
  const KEY_PIXELS = new Map([["ArrowDown", 120], ["ArrowUp", -120], ["PageDown", 600], ["PageUp", -600]]);
  const WEEK = [
    { day: "Monday", short: "Mon", sessions: [["07:00", "Flow", "Mara", 2], ["09:30", "Foundations", "Ilse", 4], ["12:15", "Flow", "Nina", 1], ["18:30", "Mat", "Joos", 3]] },
    { day: "Tuesday", short: "Tue", sessions: [["07:00", "Flow", "Mara", 3], ["09:30", "Prenatal", "Ilse", 2], ["12:15", "Mat", "Nina", 5], ["18:30", "Flow", "Joos", 0]] },
    { day: "Wednesday", short: "Wed", sessions: [["07:00", "Flow", "Nina", 1], ["09:30", "Foundations", "Ilse", 3], ["12:15", "Mat", "Mara", 4], ["18:30", "Flow", "Joos", 2]] },
    { day: "Thursday", short: "Thu", sessions: [["07:00", "Mat", "Joos", 4], ["09:30", "Flow", "Mara", 2], ["12:15", "Foundations", "Ilse", 1], ["18:30", "Prenatal", "Nina", 3]] },
    { day: "Friday", short: "Fri", sessions: [["07:00", "Flow", "Mara", 2], ["09:30", "Flow", "Nina", 0], ["12:15", "Mat", "Joos", 6], ["18:30", "Foundations", "Ilse", 4]] },
    { day: "Saturday", short: "Sat", sessions: [["09:00", "Flow", "Mara", 3], ["10:30", "Foundations", "Ilse", 2], ["12:00", "Mat", "Nina", 5]] },
    { day: "Sunday", short: "Sun", sessions: [] },
  ];

  const root = document.documentElement;
  const main = document.getElementById("main");
  const foot = document.getElementById("contact");
  const stage = document.getElementById("stage");
  const orbit = document.getElementById("orbit");
  const wordLayer = document.getElementById("word-layer");
  const wordSvg = document.getElementById("word");
  const wordText = document.getElementById("word-text");
  const label = document.getElementById("label");
  const cue = document.getElementById("cue");
  const siteHead = document.getElementById("site-head");
  const headSection = document.getElementById("head-section");
  const headProgress = document.getElementById("head-progress");
  const rail = document.getElementById("rail");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const menuLinks = Array.from(menu.querySelectorAll(".menu-link"));
  const railLinks = Array.from(rail.querySelectorAll("a"));
  const footSvg = document.getElementById("foot-word");
  const footText = document.getElementById("foot-word-text");
  const manifestoTrack = document.getElementById("manifesto-track");
  const manifestoLead = document.getElementById("manifesto-lead");
  const manifestoFoot = document.getElementById("manifesto-foot");
  const machineTrack = document.getElementById("machine-track");
  const machineCutout = document.getElementById("machine-cutout");
  const machineBar = document.getElementById("machine-progress-bar");
  const annos = [1, 2, 3].map((i) => document.getElementById(`anno-${i}`));
  const filmTrack = document.getElementById("film-track");
  const filmStrip = document.getElementById("film-strip");
  const filmBar = document.getElementById("film-bar");
  const filmCounter = document.getElementById("film-counter");
  const objectsSection = document.getElementById("objects");
  const peek = document.getElementById("peek");
  const labStage = document.getElementById("lab-stage");
  const labStack = document.getElementById("lab-stack");
  const labCarriage = document.getElementById("lab-carriage");
  const labFootbar = document.getElementById("lab-footbar");
  const labSheen = document.getElementById("lab-sheen");
  const pacerDot = document.getElementById("pacer-dot");
  const pacerLabel = document.getElementById("pacer-label");
  const pacerToggle = document.getElementById("pacer-toggle");
  const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const wideFilm = matchMedia("(min-width: 861px)");

  const state = {
    base: 0, push: 0, introStart: 0, ready: false,
    heroVisible: true, machineVisible: false, objectsVisible: false, labVisible: false,
    reduced: motionQuery.matches, menuOpen: false,
  };
  const lab = Object.assign({}, LAB_DEFAULTS, { phase: 0, playing: !motionQuery.matches, viewCur: LAB_DEFAULTS.view, tiltCur: 0, tiltTarget: 0, dragging: false });
  const tiles = [];
  const objects = [];
  const words = [];
  const tickers = new Map();
  let raf = 0, lastFrame = 0, scrollQueued = false, resizeQueued = false, navTimer = 0;
  let touchY = null;
  let filmSpan = 0;
  let peekState = { on: false, x: 0, y: 0, cx: 0, cy: 0, o: 0, co: 0, v: 0 };
  let activeDay = 0;
  let selectedSession = null;
  let holds = [];
  let lastHoldId = null;
  let billing = "monthly";

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const wrap = (v) => ((v % 100) + 100) % 100;
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
  const cellPosition = (c) => `${(c % 3) * 50}% ${Math.floor(c / 3) * 50}%`;

  function need(name, fn, on) {
    if (on) tickers.set(name, fn);
    else tickers.delete(name);
    if (tickers.size && !raf) {
      lastFrame = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  function frame(now) {
    const dt = Math.min(FRAME_CAP_MS, now - lastFrame);
    lastFrame = now;
    for (const fn of Array.from(tickers.values())) fn(dt, now);
    raf = tickers.size ? requestAnimationFrame(frame) : 0;
  }

  function tween(key, from, to, dur, apply) {
    const t0 = performance.now();
    need(`tween:${key}`, (dt, now) => {
      const k = clamp((now - t0) / dur, 0, 1);
      apply(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k >= 1) need(`tween:${key}`, null, false);
    }, true);
  }

  function surface(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function exportImage(c) { const w = c.toDataURL("image/webp", 0.92); return w.startsWith("data:image/webp") ? w : c.toDataURL("image/png"); }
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

  function buildAssets() {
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

  function createTiles() {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < TILE_COUNT; i++) {
      const el = document.createElement("div");
      el.className = "tile";
      el.style.backgroundPosition = cellPosition(CELL_ORDER[i % CELL_ORDER.length]);
      frag.appendChild(el);
      tiles.push({ el, z: -1, scale: -1 });
    }
    orbit.appendChild(frag);
  }

  function positionPlates() {
    for (const p of document.querySelectorAll(".plate[data-cell], .peek")) {
      if (p.dataset.cell) p.style.backgroundPosition = cellPosition(Number(p.dataset.cell));
    }
  }

  function computeLayout(w, h) {
    if (w < 820 && h > w) {
      const radius = w * 0.62, pad = Math.max(8, w * 0.02);
      return { w, h, cx: w * 0.5, cy: h * 0.42, rx: radius, ry: radius, tile: Math.round(Math.min(w * 0.115, 60)), padL: pad, padR: pad, labelSize: 12, labelLeft: Math.max(16, w * 0.045), labelGap: 12 };
    }
    const s = Math.max(0.42, Math.min(w / 1440, h / 900));
    const k = Math.max(w / 1440, 0.6);
    return { w, h, cx: w * 0.5, cy: h * 0.44, rx: 470 * s, ry: 470 * s, tile: Math.round(70 * s), padL: 12 * k, padR: 25 * k, labelSize: Math.max(12, 21 * s), labelLeft: Math.max(16, (40 * w) / 1440), labelGap: Math.max(8, 11 * s) };
  }

  function spiralPoint(t, l) { const a = ANGLE * t, f = 1 - SHRINK * t; return [l.cx + Math.cos(a) * l.rx * f, l.cy + Math.sin(a) * l.ry * f]; }
  function spiralTangent(t, l) {
    const a = ANGLE * t, f = 1 - SHRINK * t;
    return [l.rx * (-Math.sin(a) * ANGLE * f - Math.cos(a) * SHRINK), l.ry * (Math.cos(a) * ANGLE * f - Math.sin(a) * SHRINK)];
  }

  function buildSpiralPath(l) {
    const h = 1 / SEGMENTS;
    const r2 = (n) => Math.round(n * 100) / 100;
    let [px, py] = spiralPoint(0, l);
    let d = `M ${r2(px)} ${r2(py)}`;
    for (let i = 0; i < SEGMENTS; i++) {
      const t0 = i * h, t1 = t0 + h;
      const [qx, qy] = spiralPoint(t1, l);
      const [u0, v0] = spiralTangent(t0, l);
      const [u1, v1] = spiralTangent(t1, l);
      d += ` C ${r2(px + (u0 * h) / 3)} ${r2(py + (v0 * h) / 3)} ${r2(qx - (u1 * h) / 3)} ${r2(qy - (v1 * h) / 3)} ${r2(qx)} ${r2(qy)}`;
      px = qx; py = qy;
    }
    return `path("${d}")`;
  }

  function fitCropWord(svg, text, w, h, padL, padR, capRatio) {
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    text.setAttribute("x", "0"); text.setAttribute("y", "0"); text.setAttribute("font-size", "100");
    const measured = text.getComputedTextLength();
    const target = w - padL - padR;
    const natural = measured > 0 ? (100 * target) / measured : target / 3.1;
    const size = Math.min(natural, h * capRatio);
    text.setAttribute("font-size", String(size));
    const bbox = text.getBBox();
    const baseline = h + 0.04 * size;
    text.setAttribute("x", String(padL - bbox.x));
    text.setAttribute("y", String(baseline));
    return baseline + bbox.y;
  }

  function measureFilm() {
    filmSpan = wideFilm.matches && !state.reduced ? Math.max(0, filmStrip.scrollWidth - window.innerWidth) : 0;
  }

  function applyLayout() {
    const first = !state.ready;
    const w = stage.clientWidth;
    const l = computeLayout(w, stage.clientHeight);
    stage.style.setProperty("--path", buildSpiralPath(l));
    for (const t of tiles) { t.el.style.width = `${l.tile}px`; t.el.style.height = `${l.tile}px`; }
    const capTop = fitCropWord(wordSvg, wordText, l.w, l.h, l.padL, l.padR, 0.5);
    label.style.fontSize = `${l.labelSize}px`;
    label.style.left = `${l.labelLeft}px`;
    label.style.top = `${capTop - l.labelGap - 0.8 * l.labelSize}px`;
    const footH = Math.round(Math.min(520, Math.max(96, w * 0.34)));
    footSvg.style.height = `${footH}px`;
    fitCropWord(footSvg, footText, w, footH, l.padL, l.padR, 0.92);
    measureFilm();
    if (first) {
      state.ready = true;
      state.introStart = performance.now();
      root.classList.add("ready");
    }
    if (state.reduced || (!first && !tickers.has("hero"))) paintTiles(-1);
  }

  function paintTiles(introElapsed) {
    for (let i = 0; i < TILE_COUNT; i++) {
      const tile = tiles[i];
      const d = wrap(state.base + i * SPACING);
      let position = d;
      let alpha = Math.min(1, d / 10, (100 - d) / 10);
      let scale = 1 - 0.16 * (d / 100);
      if (introElapsed >= 0) {
        const k = clamp((introElapsed - (d / 100) * INTRO_STAGGER_MS) / INTRO_DURATION_MS, 0, 1);
        const e = Math.sin((k * Math.PI) / 2);
        position = Math.max(0, d - INTRO_GLIDE * (1 - e));
        alpha *= e;
        scale *= 0.85 + 0.15 * e;
      }
      tile.el.style.offsetDistance = `${position}%`;
      tile.el.style.opacity = String(Math.round(alpha * 1000) / 1000);
      const z = 1 + Math.floor(d / 10);
      if (tile.z !== z) { tile.el.style.zIndex = String(z); tile.z = z; }
      const s = Math.round(scale * 1000) / 1000;
      if (tile.scale !== s) { tile.el.style.scale = String(s); tile.scale = s; }
    }
  }

  function heroTick(dt, now) {
    state.base = wrap(state.base + DRIFT_PER_MS * dt);
    if (state.push !== 0) {
      const step = state.push * (1 - Math.exp(-dt / PUSH_TAU_MS));
      state.base = wrap(state.base + step);
      state.push -= step;
      if (Math.abs(state.push) < 0.0001) state.push = 0;
    }
    const elapsed = now - state.introStart;
    paintTiles(elapsed < INTRO_STAGGER_MS + INTRO_DURATION_MS ? elapsed : -1);
    const sy = Math.min(window.scrollY, stage.clientHeight);
    wordLayer.style.transform = `translate3d(0, ${(sy * 0.3).toFixed(1)}px, 0)`;
    orbit.style.transform = `translate3d(0, ${(sy * 0.14).toFixed(1)}px, 0)`;
  }

  function syncHero() {
    const on = !state.reduced && state.ready && state.heroVisible && !state.menuOpen;
    need("hero", heroTick, on);
    if (!on && state.ready) paintTiles(-1);
  }

  function addPush(px) {
    if (!state.reduced && state.heroVisible && !state.menuOpen) state.push += px * PUSH_PER_PX;
  }

  function onWheel(e) {
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= window.innerHeight;
    addPush(clamp(dy, -400, 400));
  }

  function onTouchStart(e) { touchY = e.touches[0].clientY; }
  function onTouchMove(e) {
    if (touchY === null) return;
    const y = e.touches[0].clientY;
    addPush((touchY - y) * 1.6);
    touchY = y;
  }
  function onTouchEnd() { touchY = null; }

  function onKeyDown(e) {
    if (state.menuOpen) {
      if (e.key === "Escape") closeMenu();
      else if (e.key === "Tab") trapFocus(e);
      return;
    }
    const px = e.code === "Space" ? (e.shiftKey ? -600 : 600) : KEY_PIXELS.get(e.key);
    if (px !== undefined) addPush(px);
  }

  function splitWords() {
    const text = manifestoLead.textContent.trim().replace(/\s+/g, " ");
    manifestoLead.textContent = "";
    text.split(" ").forEach((w, i, arr) => {
      const span = document.createElement("span");
      span.className = "w";
      span.textContent = w;
      manifestoLead.appendChild(span);
      if (i < arr.length - 1) manifestoLead.appendChild(document.createTextNode(" "));
      words.push({ el: span, v: -1 });
    });
  }

  function updateScroll() {
    scrollQueued = false;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    const docH = Math.max(1, document.documentElement.scrollHeight - vh);
    headProgress.style.transform = `scaleX(${clamp(sy / docH, 0, 1).toFixed(4)})`;
    if (state.reduced) return;

    const mr = manifestoTrack.getBoundingClientRect();
    if (mr.bottom > -vh && mr.top < vh * 2) {
      const total = mr.height - vh;
      const p = total > 0 ? clamp(-mr.top / total, 0, 1) : 1;
      const n = words.length;
      for (let i = 0; i < n; i++) {
        const v = clamp(p * (n + 6) - i, 0, 1);
        const o = Math.round((0.14 + 0.86 * v) * 100) / 100;
        if (words[i].v !== o) { words[i].el.style.opacity = String(o); words[i].v = o; }
      }
      manifestoFoot.classList.toggle("on", p > 0.72);
    }

    if (state.machineVisible) {
      const r = machineTrack.getBoundingClientRect();
      const total = r.height - vh;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 1;
      machineCutout.style.transform = `translate3d(0, ${((0.5 - p) * 34).toFixed(1)}px, 0) rotateX(${(7 - 9 * p).toFixed(2)}deg) rotateY(${(-15 + 30 * p).toFixed(2)}deg) scale(${(0.94 + 0.1 * p).toFixed(3)})`;
      machineBar.style.transform = `scaleY(${p.toFixed(3)})`;
      annos.forEach((a, i) => a.classList.toggle("on", p >= ANNO_THRESHOLDS[i]));
    }

    if (filmSpan > 0) {
      const r = filmTrack.getBoundingClientRect();
      const total = r.height - vh;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 1;
      filmStrip.style.transform = `translate3d(${(-p * filmSpan).toFixed(1)}px, 0, 0)`;
      filmBar.style.transform = `scaleX(${p.toFixed(3)})`;
      const idx = Math.min(4, Math.floor(p * 4) + 1);
      const txt = `0${idx} / 04`;
      if (filmCounter.textContent !== txt) filmCounter.textContent = txt;
    }
  }

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScroll);
  }

  function labResistance() {
    return Object.keys(SPRING_KG).reduce((sum, k) => sum + (lab[k] ? SPRING_KG[k] : 0), 0);
  }

  function labSync() {
    const kg = labResistance();
    const count = Object.keys(SPRING_KG).filter((k) => lab[k]).length;
    document.getElementById("out-resistance").textContent = String(kg);
    document.getElementById("out-travel").textContent = `${lab.travel}%`;
    document.getElementById("out-tempo").textContent = `${lab.tempo.toFixed(1)}s`;
    document.getElementById("out-reps").textContent = String(Math.round((lab.length * 60) / lab.tempo));
    document.getElementById("spring-count").textContent = `${count} of 4`;
    document.getElementById("val-travel").textContent = `${lab.travel}%`;
    document.getElementById("val-tempo").textContent = `${lab.tempo.toFixed(1)} s`;
    document.getElementById("val-light").textContent = `${lab.light}°`;
    document.getElementById("val-view").textContent = `${Math.round(lab.view)}°`;
    document.getElementById("val-distance").textContent = `${lab.distance}%`;
    for (const b of document.querySelectorAll(".spring")) b.setAttribute("aria-pressed", String(!!lab[b.dataset.spring]));
    for (const b of document.querySelectorAll("#seg-footbar button")) b.setAttribute("aria-pressed", String(Number(b.dataset.foot) === lab.foot));
    for (const b of document.querySelectorAll("#seg-length button")) b.setAttribute("aria-pressed", String(Number(b.dataset.len) === lab.length));
    document.getElementById("in-travel").value = String(lab.travel);
    document.getElementById("in-tempo").value = String(lab.tempo);
    document.getElementById("in-light").value = String(lab.light);
    document.getElementById("in-view").value = String(Math.round(lab.view));
    document.getElementById("in-distance").value = String(lab.distance);
    for (const k of Object.keys(SPRING_KG)) document.getElementById(`lab-spring-${k}`).style.opacity = lab[k] ? "1" : "0";
    labFootbar.style.transform = `rotate(${[-7, 0, 7][lab.foot]}deg)`;
    labSheen.style.transform = `rotate(${lab.light}deg)`;
    const intensity = kg >= 43 ? "a strong hour" : kg >= 25 ? "a balanced hour" : "a light, restorative hour";
    const bars = ["low", "mid", "high"][lab.foot];
    document.getElementById("lab-note").textContent = count === 0
      ? "No springs — the carriage runs free. Add tension before you press."
      : `${count} spring${count > 1 ? "s" : ""}, ${bars} footbar, ${lab.length} minutes — ${intensity}.`;
    const body = `Setup: ${Object.keys(SPRING_KG).filter((k) => lab[k]).map((k) => `${k} ${SPRING_KG[k]}kg`).join(", ") || "no springs"}; travel ${lab.travel}%; footbar ${bars}; tempo ${lab.tempo.toFixed(1)}s; session ${lab.length} min; ${kg}kg total.`;
    document.getElementById("lab-cta").href = `mailto:hello@pilates.studio?subject=${encodeURIComponent("Reformer setup")}&body=${encodeURIComponent(body)}`;
    if (state.reduced || !lab.playing) renderLab(0);
  }

  function renderLab(drift) {
    const maxPx = (lab.travel / 100) * 240;
    const wave = 0.5 - 0.5 * Math.cos(lab.phase * Math.PI * 2);
    const dx = maxPx * wave;
    labCarriage.style.transform = `translate3d(${((dx / 1400) * 100).toFixed(3)}%, 0, 0)`;
    const stretch = (222 + dx) / 222;
    for (const k of Object.keys(SPRING_KG)) {
      const el = document.getElementById(`lab-spring-${k}`);
      el.style.transform = `scaleX(${stretch.toFixed(4)})`;
    }
    pacerDot.style.transform = `translate3d(${(wave * 100).toFixed(2)}%, 0, 0)`;
    pacerDot.style.left = `${(wave * 100).toFixed(2)}%`;
    const label = lab.playing ? (lab.phase < 0.5 ? "Inhale" : "Exhale") : "Paused";
    if (pacerLabel.textContent !== label) pacerLabel.textContent = label;
    const idle = state.reduced ? 0 : Math.sin(drift / 4200) * 1.6;
    labStack.style.transform = `rotateX(${lab.tiltCur.toFixed(2)}deg) rotateY(${(lab.viewCur + idle).toFixed(2)}deg) scale(${(lab.distance / 100).toFixed(3)})`;
  }

  function labTick(dt, now) {
    if (lab.playing) lab.phase = (lab.phase + dt / (lab.tempo * 1000)) % 1;
    const k = 1 - Math.exp(-dt / 130);
    lab.viewCur += (lab.view - lab.viewCur) * k;
    lab.tiltCur += (lab.tiltTarget - lab.tiltCur) * k;
    renderLab(now);
  }

  function syncLab() {
    need("lab", labTick, !state.reduced && state.labVisible);
    if (state.reduced || !state.labVisible) renderLab(0);
  }

  function initLab() {
    for (const b of document.querySelectorAll(".spring")) {
      b.addEventListener("click", () => { lab[b.dataset.spring] = !lab[b.dataset.spring]; labSync(); });
    }
    for (const b of document.querySelectorAll("#seg-footbar button")) {
      b.addEventListener("click", () => { lab.foot = Number(b.dataset.foot); labSync(); });
    }
    for (const b of document.querySelectorAll("#seg-length button")) {
      b.addEventListener("click", () => { lab.length = Number(b.dataset.len); labSync(); });
    }
    const bind = (id, key, parse) => {
      document.getElementById(id).addEventListener("input", (e) => { lab[key] = parse(e.target.value); labSync(); });
    };
    bind("in-travel", "travel", Number);
    bind("in-tempo", "tempo", Number);
    bind("in-light", "light", Number);
    bind("in-view", "view", Number);
    bind("in-distance", "distance", Number);
    document.getElementById("lab-reset").addEventListener("click", () => {
      Object.assign(lab, LAB_DEFAULTS);
      lab.phase = 0;
      labSync();
    });
    document.getElementById("lab-random").addEventListener("click", () => {
      for (const k of Object.keys(SPRING_KG)) lab[k] = Math.random() > 0.45;
      if (!Object.keys(SPRING_KG).some((k) => lab[k])) lab.blue = true;
      lab.travel = 30 + Math.round(Math.random() * 70);
      lab.foot = Math.floor(Math.random() * 3);
      lab.tempo = 3 + Math.round(Math.random() * 14) / 2;
      lab.length = [25, 50, 75][Math.floor(Math.random() * 3)];
      lab.light = Math.round(Math.random() * 360);
      lab.view = Math.round(-24 + Math.random() * 48);
      labSync();
    });
    pacerToggle.addEventListener("click", () => {
      lab.playing = !lab.playing;
      pacerToggle.textContent = lab.playing ? "Pause" : "Play";
      pacerToggle.setAttribute("aria-pressed", String(lab.playing));
      labSync();
    });
    let dragX = 0, dragY = 0, dragView = 0, dragTilt = 0, pointerId = null;
    labStage.addEventListener("pointerdown", (e) => {
      if (state.reduced) return;
      pointerId = e.pointerId;
      dragX = e.clientX; dragY = e.clientY;
      dragView = lab.view; dragTilt = lab.tiltTarget;
      lab.dragging = true;
      labStage.classList.add("dragging");
      labStage.setPointerCapture(e.pointerId);
    });
    labStage.addEventListener("pointermove", (e) => {
      if (!lab.dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - dragX;
      lab.view = clamp(dragView + dx * 0.22, -30, 30);
      if (e.pointerType !== "touch") lab.tiltTarget = clamp(dragTilt - (e.clientY - dragY) * 0.12, -12, 12);
      document.getElementById("in-view").value = String(Math.round(lab.view));
      document.getElementById("val-view").textContent = `${Math.round(lab.view)}°`;
    });
    const endDrag = (e) => {
      if (pointerId !== null && e.pointerId !== pointerId) return;
      lab.dragging = false;
      pointerId = null;
      labStage.classList.remove("dragging");
      lab.tiltTarget = 0;
      labSync();
    };
    labStage.addEventListener("pointerup", endDrag);
    labStage.addEventListener("pointercancel", endDrag);
    labSync();
  }

  function sessionId(dayIdx, time) { return `${dayIdx}-${time}`; }
  function baseSpots(dayIdx, time) {
    const s = WEEK[dayIdx].sessions.find((x) => x[0] === time);
    return s ? s[3] : 0;
  }
  function spotsLeft(dayIdx, time) {
    const id = sessionId(dayIdx, time);
    return Math.max(0, baseSpots(dayIdx, time) - holds.filter((h) => h.id === id && !h.waitlist).length);
  }

  function loadHolds() {
    try {
      const raw = localStorage.getItem("pilates-holds");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) holds = parsed.filter((h) => h && typeof h.id === "string");
      }
    } catch (err) { holds = []; }
  }
  function saveHolds() {
    try { localStorage.setItem("pilates-holds", JSON.stringify(holds)); } catch (err) { /* storage unavailable */ }
  }

  function renderDays() {
    const wrapEl = document.getElementById("days");
    wrapEl.textContent = "";
    WEEK.forEach((d, i) => {
      const b = document.createElement("button");
      b.className = "day-tab";
      b.type = "button";
      b.role = "tab";
      b.id = `tab-${i}`;
      b.setAttribute("aria-selected", String(i === activeDay));
      b.setAttribute("aria-controls", "sessions");
      b.tabIndex = i === activeDay ? 0 : -1;
      b.textContent = d.day;
      b.addEventListener("click", () => selectDay(i));
      b.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        selectDay((activeDay + dir + WEEK.length) % WEEK.length);
        document.getElementById(`tab-${activeDay}`).focus();
      });
      wrapEl.appendChild(b);
    });
  }

  function selectDay(i) {
    activeDay = i;
    for (const b of document.querySelectorAll(".day-tab")) {
      const on = Number(b.id.split("-")[1]) === i;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    }
    renderSessions();
  }

  function renderSessions() {
    const host = document.getElementById("sessions");
    host.setAttribute("aria-labelledby", `tab-${activeDay}`);
    host.textContent = "";
    const day = WEEK[activeDay];
    if (!day.sessions.length) {
      const p = document.createElement("p");
      p.className = "rest-line";
      p.textContent = "Sunday — the studio rests. Private sessions by arrangement.";
      host.appendChild(p);
      return;
    }
    day.sessions.forEach(([time, name, teacher]) => {
      const id = sessionId(activeDay, time);
      const left = spotsLeft(activeDay, time);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sess";
      b.setAttribute("aria-pressed", String(selectedSession === id));
      const tone = left === 0 ? "var(--danger)" : left === 1 ? "var(--warn)" : "var(--ok)";
      b.innerHTML = `<span class="sess-time">${time}</span><span><span class="sess-name">${name}</span><span class="sess-teacher">with ${teacher}</span></span><span class="sess-spots" style="--tone:${tone}"><i aria-hidden="true"></i>${left === 0 ? "Waitlist" : `${left} spot${left > 1 ? "s" : ""}`}</span>`;
      b.addEventListener("click", () => {
        selectedSession = id;
        renderSessions();
        renderBooking();
      });
      host.appendChild(b);
    });
  }

  function findSelected() {
    if (!selectedSession) return null;
    const [d, time] = selectedSession.split("-");
    const dayIdx = Number(d);
    const s = WEEK[dayIdx].sessions.find((x) => x[0] === time);
    if (!s) return null;
    return { id: selectedSession, dayIdx, time, name: s[1], teacher: s[2], day: WEEK[dayIdx].day, left: spotsLeft(dayIdx, time) };
  }

  function renderBooking() {
    const summary = document.getElementById("book-summary");
    const form = document.getElementById("book-form");
    const sel = findSelected();
    if (!sel) {
      summary.textContent = "Select a session to hold a spot.";
      form.classList.remove("open");
      return;
    }
    const already = holds.some((h) => h.id === sel.id);
    summary.innerHTML = `<b>${sel.day} ${sel.time} — ${sel.name}</b>with ${sel.teacher} · ${sel.left === 0 ? "waitlist only" : `${sel.left} spot${sel.left > 1 ? "s" : ""} left`}${already ? " · already held by you" : ""}`;
    form.classList.toggle("open", !already);
    document.getElementById("book-submit").firstChild.nodeValue = sel.left === 0 ? "Join the waitlist" : "Hold my spot";
  }

  function renderHolds() {
    const host = document.getElementById("holds");
    host.textContent = "";
    host.hidden = holds.length === 0;
    if (!holds.length) return;
    const head = document.createElement("p");
    head.className = "micro";
    head.style.padding = "13px 0";
    head.textContent = `Your holds — ${holds.length}`;
    host.appendChild(head);
    holds.forEach((h) => {
      const row = document.createElement("div");
      row.className = "hold";
      row.innerHTML = `<p>${h.day} ${h.time} — ${h.name}<span>${h.waitlist ? "Waitlist" : "Held 20 min"} · ${h.person}</span></p>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Release";
      btn.addEventListener("click", () => removeHold(h.uid));
      row.appendChild(btn);
      host.appendChild(row);
    });
  }

  function removeHold(uid) {
    holds = holds.filter((h) => h.uid !== uid);
    saveHolds();
    renderSessions();
    renderBooking();
    renderHolds();
  }

  function showStatus(text, warn) {
    const box = document.getElementById("book-status");
    box.hidden = false;
    box.classList.toggle("warn", !!warn);
    document.getElementById("book-status-text").textContent = text;
  }

  function initBooking() {
    loadHolds();
    renderDays();
    renderSessions();
    renderBooking();
    renderHolds();
    const form = document.getElementById("book-form");
    const nameInput = document.getElementById("book-name");
    const emailInput = document.getElementById("book-email");
    const errName = document.getElementById("err-name");
    const errEmail = document.getElementById("err-email");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const sel = findSelected();
      if (!sel) return;
      const person = nameInput.value.trim();
      const email = emailInput.value.trim();
      let ok = true;
      if (person.length < 2) { errName.textContent = "Please tell us your name."; nameInput.setAttribute("aria-invalid", "true"); ok = false; }
      else { errName.textContent = ""; nameInput.removeAttribute("aria-invalid"); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { errEmail.textContent = "A valid email, so we can confirm."; emailInput.setAttribute("aria-invalid", "true"); ok = false; }
      else { errEmail.textContent = ""; emailInput.removeAttribute("aria-invalid"); }
      if (!ok) return;
      const uid = `${sel.id}-${Date.now()}`;
      const waitlist = sel.left === 0;
      holds.push({ uid, id: sel.id, day: sel.day, time: sel.time, name: sel.name, person, email, waitlist });
      lastHoldId = uid;
      saveHolds();
      nameInput.value = "";
      emailInput.value = "";
      renderSessions();
      renderBooking();
      renderHolds();
      showStatus(waitlist
        ? `You are on the waitlist for ${sel.day} ${sel.time}. We write the moment a spot opens.`
        : `Held for 20 minutes — ${sel.day} ${sel.time}, ${sel.name}. Confirmation sent to ${email}.`, waitlist);
    });
    document.getElementById("book-undo").addEventListener("click", () => {
      if (!lastHoldId) return;
      removeHold(lastHoldId);
      lastHoldId = null;
      document.getElementById("book-status").hidden = true;
    });
  }

  function initBilling() {
    for (const b of document.querySelectorAll("#seg-billing button")) {
      b.addEventListener("click", () => {
        billing = b.dataset.billing;
        for (const o of document.querySelectorAll("#seg-billing button")) o.setAttribute("aria-pressed", String(o.dataset.billing === billing));
        for (const el of document.querySelectorAll(".tier-price")) {
          const to = Number(el.dataset[billing]);
          const from = Number(el.textContent.replace(/[^\d]/g, "")) || to;
          if (state.reduced) { el.textContent = `€${to}`; continue; }
          tween(`price-${el.dataset.monthly}-${el.dataset.pack}`, from, to, 620, (v) => { el.textContent = `€${Math.round(v)}`; });
        }
        for (const el of document.querySelectorAll(".tier-unit")) el.textContent = billing === "monthly" ? el.dataset.unitMonthly : el.dataset.unitPack;
        for (const el of document.querySelectorAll(".tier-desc[data-desc-monthly]")) el.textContent = billing === "monthly" ? el.dataset.descMonthly : el.dataset.descPack;
      });
    }
  }

  function initClock() {
    const stateEl = document.getElementById("studio-state");
    const stateText = document.getElementById("studio-state-text");
    const clock = document.getElementById("studio-clock");
    const tick = () => {
      let parts;
      try {
        parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      } catch (err) {
        const d = new Date();
        parts = [{ type: "weekday", value: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] }, { type: "hour", value: String(d.getHours()).padStart(2, "0") }, { type: "minute", value: String(d.getMinutes()).padStart(2, "0") }];
      }
      const get = (t) => (parts.find((p) => p.type === t) || {}).value || "";
      const wd = get("weekday");
      const hour = Number(get("hour"));
      const minute = Number(get("minute"));
      clock.textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      const table = { Mon: [7, 21], Tue: [7, 21], Wed: [7, 21], Thu: [7, 21], Fri: [7, 21], Sat: [9, 14], Sun: null };
      const win = table[wd];
      const mins = hour * 60 + minute;
      const open = !!win && mins >= win[0] * 60 && mins < win[1] * 60;
      stateEl.classList.toggle("closed", !open);
      stateText.textContent = open ? `Open · closes ${String(win[1]).padStart(2, "0")}:00` : "Closed · by appointment";
    };
    tick();
    setInterval(tick, 30000);
  }

  function initObjects() {
    for (const fig of document.querySelectorAll(".object")) {
      const o = { fig, par: fig.querySelector(".object-parallax"), tilt: fig.querySelector(".object-tilt"), speed: parseFloat(fig.dataset.speed) || 0.06, tx: 0, ty: 0, cx: 0, cy: 0 };
      fig.addEventListener("pointermove", (e) => {
        if (state.reduced || e.pointerType === "touch") return;
        const r = fig.getBoundingClientRect();
        o.tx = -(((e.clientY - r.top) / r.height) * 2 - 1) * 7;
        o.ty = (((e.clientX - r.left) / r.width) * 2 - 1) * 9;
      });
      fig.addEventListener("pointerleave", () => { o.tx = 0; o.ty = 0; });
      objects.push(o);
    }
  }

  function objectsTick(dt) {
    const vh = window.innerHeight;
    const k = 1 - Math.exp(-dt / 110);
    for (const o of objects) {
      const r = o.fig.getBoundingClientRect();
      const ty = clamp(-(r.top + r.height / 2 - vh / 2) * o.speed, -30, 30);
      o.par.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      o.cx += (o.tx - o.cx) * k;
      o.cy += (o.ty - o.cy) * k;
      o.tilt.style.transform = `rotateX(${o.cx.toFixed(2)}deg) rotateY(${o.cy.toFixed(2)}deg)`;
    }
  }

  function initPeek() {
    if (!finePointer.matches) return;
    for (const row of document.querySelectorAll("[data-peek]")) {
      row.addEventListener("pointerenter", (e) => {
        if (state.reduced || e.pointerType === "touch") return;
        peek.style.backgroundPosition = cellPosition(Number(row.dataset.peek));
        peekState.on = true;
        peekState.x = peekState.cx = e.clientX;
        peekState.y = peekState.cy = e.clientY;
        need("peek", peekTick, true);
      });
      row.addEventListener("pointermove", (e) => {
        if (!peekState.on) return;
        peekState.v = clamp((e.clientX - peekState.x) * 0.35, -8, 8);
        peekState.x = e.clientX;
        peekState.y = e.clientY;
      });
      row.addEventListener("pointerleave", () => { peekState.on = false; });
    }
  }

  function peekTick(dt) {
    const k = 1 - Math.exp(-dt / 90);
    peekState.cx += (peekState.x - peekState.cx) * k;
    peekState.cy += (peekState.y - peekState.cy) * k;
    peekState.co += ((peekState.on ? 1 : 0) - peekState.co) * k;
    peekState.v *= 0.9;
    peek.style.opacity = peekState.co.toFixed(3);
    peek.style.transform = `translate3d(${(peekState.cx + 28).toFixed(1)}px, ${(peekState.cy - 82).toFixed(1)}px, 0) rotate(${peekState.v.toFixed(2)}deg) scale(${(0.94 + peekState.co * 0.06).toFixed(3)})`;
    if (!peekState.on && peekState.co < 0.005) {
      peek.style.opacity = "0";
      need("peek", null, false);
    }
  }

  function setActiveNav(id, text) {
    for (const link of menuLinks) link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    for (const link of railLinks) {
      const on = link.dataset.rail === id;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    if (headSection.textContent === text) return;
    headSection.textContent = text;
    headSection.classList.remove("swap");
    void headSection.offsetWidth;
    headSection.classList.add("swap");
  }

  function initObservers() {
    const heroIO = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        state.heroVisible = entry.isIntersecting;
        const past = entry.intersectionRatio < 0.35;
        siteHead.classList.toggle("show", past);
        rail.classList.toggle("show", past);
        cue.classList.toggle("gone", entry.intersectionRatio < 0.98);
        syncHero();
      }
    }, { threshold: [0, 0.35, 0.98] });
    heroIO.observe(stage);
    const machineIO = new IntersectionObserver((entries) => {
      state.machineVisible = entries[0].isIntersecting;
      onScroll();
    }, { rootMargin: "15% 0px" });
    machineIO.observe(machineTrack);
    const objectsIO = new IntersectionObserver((entries) => {
      state.objectsVisible = entries[0].isIntersecting;
      need("objects", objectsTick, !state.reduced && state.objectsVisible);
    }, { rootMargin: "12% 0px" });
    objectsIO.observe(objectsSection);
    const labIO = new IntersectionObserver((entries) => {
      state.labVisible = entries[0].isIntersecting;
      syncLab();
    }, { rootMargin: "10% 0px" });
    labIO.observe(labStage);
    const navIO = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        clearTimeout(navTimer);
        navTimer = setTimeout(() => setActiveNav(el.id, el.dataset.nav || ""), 60);
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    for (const el of document.querySelectorAll("[data-nav]")) navIO.observe(el);
  }

  function trapFocus(e) {
    const list = [burger, ...menu.querySelectorAll("a")];
    const first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openMenu() {
    state.menuOpen = true;
    root.classList.add("menu-open");
    burger.setAttribute("aria-expanded", "true");
    main.setAttribute("inert", "");
    foot.setAttribute("inert", "");
    syncHero();
    const target = menu.querySelector(".menu-link.active") || menu.querySelector(".menu-link");
    if (target) target.focus({ preventScroll: true });
  }

  function closeMenu() {
    if (!state.menuOpen) return;
    state.menuOpen = false;
    root.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    main.removeAttribute("inert");
    foot.removeAttribute("inert");
    syncHero();
    burger.focus({ preventScroll: true });
  }

  function initMenu() {
    burger.addEventListener("click", () => (state.menuOpen ? closeMenu() : openMenu()));
    for (const link of menuLinks) link.addEventListener("click", () => closeMenu());
  }

  function initAccordion() {
    for (const head of document.querySelectorAll(".row-head")) {
      head.addEventListener("click", () => {
        const row = head.closest(".row");
        head.setAttribute("aria-expanded", String(row.classList.toggle("open")));
      });
    }
  }

  function initReveals() {
    for (const group of document.querySelectorAll("[data-stagger]")) {
      Array.from(group.children).forEach((child, i) => child.style.setProperty("--rd", `${Math.min(i * 0.07, 0.35)}s`));
    }
    for (const el of document.querySelectorAll('[data-reveal="lines"]')) {
      el.querySelectorAll(".line > span").forEach((span, i) => span.style.setProperty("--ld", `${i * 0.09}s`));
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
        for (const num of entry.target.querySelectorAll("[data-count]")) {
          const to = Number(num.dataset.count);
          if (state.reduced) { num.textContent = String(to); continue; }
          tween(`count-${to}-${num.textContent}`, 0, to, 900, (v) => { num.textContent = String(Math.round(v)); });
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    for (const el of document.querySelectorAll("[data-reveal], .rule")) io.observe(el);
    const statsIO = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        statsIO.unobserve(entry.target);
        for (const num of entry.target.querySelectorAll("[data-count]")) {
          const to = Number(num.dataset.count);
          if (state.reduced) { num.textContent = String(to); continue; }
          tween(`stat-${to}-${num.parentElement.textContent}`, 0, to, 900, (v) => { num.textContent = String(Math.round(v)); });
        }
      }
    }, { threshold: 0.4 });
    statsIO.observe(manifestoFoot);
  }

  function onResize() {
    if (resizeQueued || !state.ready) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
      resizeQueued = false;
      applyLayout();
      onScroll();
    });
  }

  function onMotionChange() {
    state.reduced = motionQuery.matches;
    lab.playing = !state.reduced;
    pacerToggle.textContent = lab.playing ? "Pause" : "Play";
    pacerToggle.setAttribute("aria-pressed", String(lab.playing));
    if (state.ready) {
      if (!state.reduced) state.introStart = performance.now() - (INTRO_STAGGER_MS + INTRO_DURATION_MS);
      syncHero();
      syncLab();
      need("objects", objectsTick, !state.reduced && state.objectsVisible);
      if (state.reduced) {
        wordLayer.style.transform = "";
        orbit.style.transform = "";
        machineCutout.style.transform = "";
        filmStrip.style.transform = "";
        for (const o of objects) { o.par.style.transform = ""; o.tilt.style.transform = ""; o.tx = o.ty = o.cx = o.cy = 0; }
        for (const w of words) { w.el.style.opacity = "1"; w.v = 1; }
      }
      measureFilm();
      onScroll();
    }
  }

  function boot() {
    if (state.ready) return;
    applyLayout();
    syncHero();
    syncLab();
    onScroll();
  }

  function init() {
    root.classList.add("js");
    createTiles();
    positionPlates();
    buildAssets();
    splitWords();
    initObjects();
    initPeek();
    initAccordion();
    initReveals();
    initMenu();
    initLab();
    initBooking();
    initBilling();
    initClock();
    initObservers();
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);
    wideFilm.addEventListener("change", () => { measureFilm(); onScroll(); });
    const css = document.getElementById("font-css");
    const cssReady = new Promise((resolve) => {
      if (css.sheet) resolve();
      else { css.addEventListener("load", resolve, { once: true }); css.addEventListener("error", resolve, { once: true }); }
    });
    const fonts = cssReady.then(() => Promise.all([
      document.fonts.load('600 100px "Plus Jakarta Sans"'),
      document.fonts.load('300 100px "Plus Jakarta Sans"'),
      document.fonts.load('400 16px "Plus Jakarta Sans"'),
      document.fonts.load('500 12px "Plus Jakarta Sans"'),
    ]).catch(() => {}));
    Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]).then(boot);
    fonts.then(() => { if (state.ready) { applyLayout(); onScroll(); } });
  }

  init();
})();
</script>
</body>
</html>