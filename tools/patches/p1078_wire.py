"""v1078 (owner: "Build it ALL"): the game in Spanish, Portuguese (Brazil), German, French and Japanese
* The language follows the device (es, pt, de, fr, ja) or the new Language setting (Settings and the sound sheet). English stays the
  default everywhere else.
* What is translated so far (docs/i18n.json, 231 strings per language): the bottom bar and menus' common buttons and labels, every
  building, research and ship name, all 53 Academy step titles and the Advisor's guidance for the first 14 steps (where new players
  drop off). The rest of the game stays in English for now; the dictionary grows over time.
* How: a light observer swaps exact matches in the page's text as it renders (never inside inputs, chat or names).
* GAME_V 1078."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1078;", s); assert k == 1
rep("${advChRow()}${advStyRow()}", "${advChRow()}${advStyRow()}${langRow()}", 3)

JS = r"""/* v1078 the game in five more languages: exact-match swaps of rendered text from docs/i18n.json */
const LANGS = [["en", "English"], ["es", "Español"], ["pt", "Português"], ["de", "Deutsch"], ["fr", "Français"], ["ja", "日本語"]];
const I18N = { d: null, lang: "en", busy: 0 };
function langPick() { let v = null; try { v = localStorage.getItem("udf.lang"); } catch (e) {} if (v && LANGS.some(x => x[0] === v)) return v; const n = String(navigator.language || "en").slice(0, 2).toLowerCase(); return LANGS.some(x => x[0] === n) ? n : "en"; }
const langRow = () => `<div class="tgl advchr"><span>Language<small>Menus, buildings, ships and the Academy. More of the game is translated over time.</small></span><span class="advseg langseg" role="group" aria-label="Language">${LANGS.map(([k, l]) => `<button class="${I18N.lang === k ? "on" : ""}" data-act="langSet" data-v="${k}" aria-pressed="${I18N.lang === k}">${l}</button>`).join("")}</span></div>`;
const I18N_SKIP = "INPUT,TEXTAREA,SCRIPT,STYLE,CANVAS,.cx,.cm,.cre,.say.chat,.fname b,.cu,#refin,.lgt,.arrow b";
function i18nNode(n) { const D = I18N.d; if (!D) return; const w = document.createTreeWalker(n.nodeType === 3 ? n.parentNode || n : n, NodeFilter.SHOW_TEXT); let t;
  const one = x => { const v = x.nodeValue; if (!v || v.length > 400) return; const k = v.trim(); if (!k || k.length < 2) return; const tr = D[k]; if (!tr || tr === k) return; const el = x.parentElement; if (el && el.closest && el.closest(I18N_SKIP)) return; x.nodeValue = v.replace(k, tr); };
  if (n.nodeType === 3) { one(n); return; } while ((t = w.nextNode())) one(t); }
function i18nStart() { I18N.lang = langPick(); if (I18N.lang === "en" || I18N.busy) return; I18N.busy = 1;
  fetch("i18n.json?v=" + GAME_V).then(r => r.ok ? r.json() : null).then(j => { if (!j || !j[I18N.lang]) return; I18N.d = j[I18N.lang]; document.documentElement.lang = I18N.lang; i18nNode(document.body);
    const mo = new MutationObserver(ms => { for (const m of ms) { if (m.type === "characterData") { i18nNode(m.target); continue; } for (const a of m.addedNodes) if (a.nodeType === 1 || a.nodeType === 3) i18nNode(a); } });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true }); I18N.mo = mo; }).catch(() => {}); }
setTimeout(() => { try { i18nStart(); } catch (e) {} }, 0);
"""
anchor = "function shFriends() {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
ACTS = """  langSet: d => { const v = d.v; if (!LANGS.some(x => x[0] === v)) return; try { localStorage.setItem("udf.lang", v); } catch (e) {} if (v === I18N.lang) return; toast(v === "en" ? "Language: English. Reloading…" : "Language changed. Reloading…", "info"); setTimeout(() => location.reload(), 600); },
  nameSave: () => {"""
rep("  nameSave: () => {", ACTS)
CSS = """.langseg{flex-wrap:wrap;justify-content:flex-end}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 100000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
