# -*- coding: utf-8 -*-
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "js" / "main.js"
js = path.read_text(encoding="utf-8")

start = js.index("  function surface(")
end = js.index("  function createTiles()")
js = js[:start] + js[end:]

js = js.replace("    buildAssets();\n", "")

helpers = '''  function cleanText(value, max) {
    if (typeof value !== "string") return "";
    return value.replace(/[<>\\u0000-\\u001F]/g, "").trim().slice(0, max);
  }

  function isHoldId(id) {
    return typeof id === "string" && /^[0-6]-\\d{2}:\\d{2}$/.test(id);
  }

  function node(tag, attrs, kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === "className") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k === "styleTone") el.style.setProperty("--tone", v);
        else el.setAttribute(k, v === true ? "" : String(v));
      }
    }
    if (kids) for (const child of kids) if (child) el.appendChild(child);
    return el;
  }

'''
marker = "  function sessionId("
if marker not in js:
    raise SystemExit("sessionId not found")
js = js.replace(marker, helpers + marker, 1)

old_load = '''  function loadHolds() {
    try {
      const raw = localStorage.getItem("pilates-holds");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) holds = parsed.filter((h) => h && typeof h.id === "string");
      }
    } catch (err) { holds = []; }
  }'''

new_load = '''  function loadHolds() {
    try {
      const raw = localStorage.getItem("pilates-holds");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      holds = parsed.map((h) => {
        if (!h || typeof h !== "object" || !isHoldId(h.id)) return null;
        const person = cleanText(h.person, 80);
        const email = cleanText(h.email, 120);
        const day = cleanText(h.day, 16);
        const time = cleanText(h.time, 8);
        const name = cleanText(h.name, 32);
        const uid = cleanText(h.uid, 64);
        if (!person || !uid) return null;
        return { uid, id: h.id, day, time, name, person, email, waitlist: !!h.waitlist };
      }).filter(Boolean);
    } catch (err) { holds = []; }
  }'''

if old_load not in js:
    raise SystemExit("loadHolds block not found")
js = js.replace(old_load, new_load)

old_sess = '''      const tone = left === 0 ? "var(--danger)" : left === 1 ? "var(--warn)" : "var(--ok)";
      b.innerHTML = `<span class="sess-time">${time}</span><span><span class="sess-name">${name}</span><span class="sess-teacher">with ${teacher}</span></span><span class="sess-spots" style="--tone:${tone}"><i aria-hidden="true"></i>${left === 0 ? "Waitlist" : `${left} spot${left > 1 ? "s" : ""}`}</span>`;
'''

new_sess = '''      const tone = left === 0 ? "var(--danger)" : left === 1 ? "var(--warn)" : "var(--ok)";
      b.append(
        node("span", { className: "sess-time", text: time }),
        node("span", null, [
          node("span", { className: "sess-name", text: name }),
          node("span", { className: "sess-teacher", text: `with ${teacher}` }),
        ]),
        node("span", { className: "sess-spots", styleTone: tone }, [
          node("i", { "aria-hidden": "true" }),
          document.createTextNode(left === 0 ? "Waitlist" : `${left} spot${left > 1 ? "s" : ""}`),
        ]),
      );
'''

if old_sess not in js:
    raise SystemExit("renderSessions innerHTML not found")
js = js.replace(old_sess, new_sess)

old_book = '''    summary.innerHTML = `<b>${sel.day} ${sel.time} — ${sel.name}</b>with ${sel.teacher} · ${sel.left === 0 ? "waitlist only" : `${sel.left} spot${sel.left > 1 ? "s" : ""} left`}${already ? " · already held by you" : ""}`;
'''
new_book = '''    summary.replaceChildren(
      node("b", { text: `${sel.day} ${sel.time} — ${sel.name}` }),
      document.createTextNode(`with ${sel.teacher} · ${sel.left === 0 ? "waitlist only" : `${sel.left} spot${sel.left > 1 ? "s" : ""} left`}${already ? " · already held by you" : ""}`),
    );
'''
if old_book not in js:
    raise SystemExit("renderBooking innerHTML not found")
js = js.replace(old_book, new_book)

old_hold = '''      row.innerHTML = `<p>${h.day} ${h.time} — ${h.name}<span>${h.waitlist ? "Waitlist" : "Held 20 min"} · ${h.person}</span></p>`;
'''
new_hold = '''      row.appendChild(node("p", { text: `${h.day} ${h.time} — ${h.name}` }, [
        node("span", { text: `${h.waitlist ? "Waitlist" : "Held 20 min"} · ${h.person}` }),
      ]));
'''
if old_hold not in js:
    raise SystemExit("renderHolds innerHTML not found")
js = js.replace(old_hold, new_hold)

# node() with text AND children: if both, text on p then children. Need to fix node() to support both.
# Currently if text is set, kids still append. Good - but textContent then appendChild works: appendChild after textContent keeps text as first node? 
# Setting textContent then appendChild replaces? No: textContent sets then appendChild adds. Good.

old_font = '''    const css = document.getElementById("font-css");
    const cssReady = new Promise((resolve) => {
      if (css.sheet) resolve();
      else { css.addEventListener("load", resolve, { once: true }); css.addEventListener("error", resolve, { once: true }); }
    });
'''
new_font = '''    const css = document.getElementById("font-css");
    const cssReady = new Promise((resolve) => {
      if (!css || css.sheet) resolve();
      else { css.addEventListener("load", resolve, { once: true }); css.addEventListener("error", resolve, { once: true }); }
    });
'''
if old_font not in js:
    raise SystemExit("font-css block not found")
js = js.replace(old_font, new_font)

if "innerHTML" in js:
    raise SystemExit("innerHTML still present")
if "buildAssets" in js:
    raise SystemExit("buildAssets still present")
if "function surface" in js:
    raise SystemExit("surface still present")

path.write_text(js, encoding="utf-8")
print("patched", path, "lines", js.count("\\n"))
