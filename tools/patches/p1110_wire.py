"""v1110 the glow treatment beyond the War Room (owner: "build it all").
* Boss and event pages (world bosses, super bosses, the Omega Cube, the Mimic, Carcinid and Hollow Choir seasons) take on their boss's
  colour: the art carries slow particles in the boss's element (fire embers rise, water motes drift, earth dust falls, air wisps cross,
  spirit glints shimmer) and an inner glow, section titles glow with a lit underline, the hull bar has a slow sheen, the facts sit on a
  lit card.
* The hull finish picker's live 3D preview now plays the finish's battle signature around the ship, exactly as it is drawn in battle:
  the Mimic mist and colour flush, the Continuum scan and lock-on brackets, the Carcinid shards closing into a shell, the Eternal halo
  and judgment glyph; ordinary finishes glow in their colour. All slow; no flashes. GAME_V 1110."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1110;", s); assert k == 1

rep("const F = LVX_FX[cv.dataset.k]; if (!F) return;", "const F = cv.dataset.rgb ? [cv.dataset.rgb, cv.dataset.mode] : LVX_FX[cv.dataset.k]; if (!F) return;")
rep("x.drawImage(HF101.r.domElement, 0, 0);", "x.drawImage(HF101.r.domElement, 0, 0); try { hfxPrev(x, W, H, sp, t); } catch (e) {} /* v1110 */")
PG = r'''
/* v1110 the hull finish's battle signature in the picker's 3D preview: the battle's own drawing, around a stand-in squadron */
const HFXP = { Q: [{ k: "hp", side: "a" }, { k: "hq", side: "d" }], hfx: [null, null], hullHit: [], shHit: [], hfF: {} };
function hfxPrev(x, W, H, sp, t) { const f = sp ? finSplit(sp)[0] : null; if (!f) return; HFXP.hfx[0] = f; const cy = 3200, c0 = t - t % cy, T = t / 1000, d = W / 700, cx = W * .5, yy = H * .52, L = W * .62;
  if (HFX_PREM[f] && f !== "carcinid") HFXP.hfF[0] = { t: c0, e: 1 }; else delete HFXP.hfF[0]; HFXP.hullHit[0] = f === "carcinid" ? c0 / 1000 : null;
  const scr = [{ x: cx, y: yy, s: 1 }, { x: W * .9, y: H * .22, s: 1 }]; hfxUnder(x, HFXP, 0, cx, yy, L, 1, t, false, d); hfxOver(x, HFXP, 0, cx, yy, L, 1, t, T, false, d, scr); }
/* the glow treatment on boss and event pages: the boss's colour, its element's particles over the art, lit titles, bars and facts */
const PG_MODE = { fire: "up", water: "drift", earth: "fall", air: "wisp", spirit: "glint" };
function pgTheme() { if (!sheet) return null; const t = sheet.type, hx = h => { const n = parseInt(String(h).slice(1), 16); return `${n >> 16},${n >> 8 & 255},${n & 255}`; };
  try { if (t === "wboss" && WB[sheet.id]) return { col: WB[sheet.id].col, mode: PG_MODE[BOSS_EL[sheet.id]] || "drift" };
    if (t === "sboss") { const k = sheet.id || sbLiveKey() || "vae"; if (SBW[k]) return { col: SBW[k].col, mode: PG_MODE[BOSS_EL[k]] || "drift" }; }
    if (t === "omega") return { col: "#5dff6a", mode: "glint" }; if (t === "mimic") return { col: "#5fe8d0", mode: "drift" }; if (t === "carcinid") return { col: "#e8b45a", mode: "drift" }; if (t === "hc") return { col: "#b89aff", mode: "wisp" }; } catch (e) {} return null; }
function pgGlow() { const sh = document.querySelector("#sheetwrap .sheet"); if (!sh) return; const th = pgTheme(); if (!th || !/^#[0-9a-f]{6}$/i.test(th.col || "")) { sh.classList.remove("glowpg"); return; }
  const n = parseInt(th.col.slice(1), 16), rgb = `${n >> 16},${n >> 8 & 255},${n & 255}`; sh.classList.add("glowpg"); sh.style.setProperty("--fc", th.col);
  const art = sh.querySelector(".sbart, .sbban, .mimban"); if (art && !art.querySelector("canvas.pgfx")) { art.classList.add("pgart"); const c = document.createElement("canvas"); c.className = "lvxfx pgfx"; c.dataset.rgb = rgb; c.dataset.mode = th.mode; c.setAttribute("aria-hidden", "true"); art.appendChild(c); } }
'''
rep("function hf101Frame(", PG.lstrip("\n") + "function hf101Frame(")
rep("function renderSheet() {", "function renderSheet() { try { return renderSheet0.apply(this, arguments); } finally { try { pgGlow(); } catch (e) {} } } /* v1110 */\nfunction renderSheet0() {")
CSS = r'''
document.head.insertAdjacentHTML("beforeend", `<style>
.glowpg h2.sec{position:relative;color:var(--fc);text-shadow:0 0 12px color-mix(in srgb,var(--fc) 60%,transparent)}.glowpg h2.sec::after{content:"";display:block;height:2px;margin-top:5px;border-radius:2px;background:linear-gradient(90deg,var(--fc),transparent 80%);box-shadow:0 0 8px var(--fc)}
.glowpg .pgart{position:relative;overflow:hidden}.glowpg .pgart canvas.pgfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}.glowpg .pgart::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 40px color-mix(in srgb,var(--fc) 35%,transparent);pointer-events:none;z-index:3}
.glowpg .wbbar i{background-image:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);background-size:60% 100%;background-repeat:no-repeat;animation:lvxSheen 5s linear infinite;box-shadow:0 0 10px var(--fc)}
.glowpg dl.kv{background:linear-gradient(100deg,color-mix(in srgb,var(--fc) 10%,transparent),rgba(255,255,255,.02));border:1px solid color-mix(in srgb,var(--fc) 26%,transparent);border-radius:12px;padding:8px 10px}
@media (prefers-reduced-motion:reduce){.glowpg .wbbar i{animation:none}}
</style>`);
'''
rep("function hf101Frame(", CSS.lstrip("\n") + "function hf101Frame(")
open(p, "w", encoding="utf-8").write(s); print("ok v1110")
