"""v1198 OFFLINE NOTICE (owner's son's iPad sat on an old saved copy for weeks without anyone knowing: it never reached the site,
so the game opened its offline copy and never heard about updates). When version.json can't be reached twice in a row the game
now shows a small amber bar: "Offline · playing your saved copy vXXXX". Retry checks again; it hides itself as soon as the site
answers (and the normal Update bar takes over if a newer build is live). Also re-checks when the device comes back online."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:70]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1198;", s); assert k == 1
rep('.then(j => { if (j && j.f) { G.flags = j.f;', '.then(j => { try { udfOff(0); } catch (e) {} if (j && j.f) { G.flags = j.f;')
rep('/* v1140 ?u= asks the service worker for the server copy */).catch(() => {}); };',
    '/* v1140 ?u= asks the service worker for the server copy */).catch(() => { try { udfOff(1); } catch (e) {} }); };')
rep('setTimeout(check, 6000); setInterval(check, 120000);',
    'setTimeout(check, 6000); setInterval(check, 120000); addEventListener("online", () => setTimeout(check, 1500)); window.__udfVerCheck = check;')
JS = r'''
/* ---------- v1198 offline notice ---------- */
let OFF_N = 0;
function udfOff(bad) {
  const ex = document.getElementById("offbar");
  if (!bad) { OFF_N = 0; if (ex) ex.remove(); return; }
  if (++OFF_N < 2 || ex) return;
  const b = document.createElement("div"); b.id = "offbar"; b.setAttribute("role", "status");
  b.innerHTML = `<span><b>Offline</b> · playing your saved copy v${GAME_V}<small>Updates and account sync resume once it is back online.</small></span><button type="button" data-k="r">Retry</button><button type="button" data-k="x" aria-label="Hide">×</button>`;
  b.onclick = e => { const k = e.target.closest("button") && e.target.closest("button").dataset.k; if (k === "x") b.remove(); else if (k === "r") { OFF_N = 1; b.querySelector("[data-k=r]").textContent = "Checking…"; try { window.__udfVerCheck(); } catch (er) {} setTimeout(() => { const q = b.querySelector("[data-k=r]"); if (q) q.textContent = "Retry"; }, 4000); } };
  document.body.appendChild(b); }
'''
CSS = '''#offbar{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:95;display:flex;align-items:center;gap:8px;box-sizing:border-box;width:min(520px,calc(100vw - 24px));padding:8px 8px 8px 14px;border-radius:14px;background:linear-gradient(180deg,rgba(54,38,12,.96),rgba(24,16,6,.97));border:1px solid #f0b44c;box-shadow:0 8px 26px rgba(0,0,0,.55),0 0 16px rgba(240,180,76,.3);font:13px var(--f-body);color:#fbf1df}
#offbar span{flex:1;min-width:0}#offbar b{font-family:var(--f-display);color:#ffc966}#offbar small{display:block;font-size:11px;opacity:.75;margin-top:2px}
#offbar button{border:1px solid #f0b44c;background:rgba(240,180,76,.18);color:#fff3dc;font:700 12px var(--f-display);letter-spacing:.06em;text-transform:uppercase;padding:8px 10px;border-radius:10px;cursor:pointer;flex:none}
#offbar button[data-k=x]{padding:8px 10px;letter-spacing:0}
'''
rep("#updbar b{", CSS + "#updbar b{")
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")

# freeze attribution v2: battle drawing, WebGL renders, main-thread long tasks, focus
rep('try { texCanvas = T("texture", texCanvas); } catch (e) {}',
    'try { texCanvas = T("texture", texCanvas); } catch (e) {} try { drawBattle = T("bdraw", drawBattle); } catch (e) {}')
rep("if (rd > 700) { PF.frz.push([Math.round(rd), k, Date.now(), pfzTop()]);",
    "if (rd > 700) { PF.frz.push([Math.round(rd), k, Date.now(), pfzTop() + pfzCtx(rd)]);")
JS2 = r"""
/* ---------- v1198 freeze attribution v2 (perf reports): what else held the frame ----------
   gl = time inside WebGL render calls, lt = main-thread long tasks overlapping the stall (Chromium only), and the page state:
   hid (hidden), blur (window not focused). A stall with none of these is the browser or the GPU, not the game's script. */
const PFZ_LT = [];
try { new PerformanceObserver(l => { for (const e of l.getEntries()) { PFZ_LT.push([e.startTime, e.duration]); if (PFZ_LT.length > 40) PFZ_LT.shift(); } }).observe({ type: "longtask", buffered: false }); } catch (e) {}
function pfzCtx(rd) { const now = performance.now(), from = now - rd; let lt = 0; for (const [s, d] of PFZ_LT) { const a = Math.max(s, from), b = Math.min(s + d, now); if (b > a) lt += b - a; }
  const o = []; if (lt > 0) o.push("lt:" + Math.round(lt)); try { if (document.hidden) o.push("hid"); else if (!document.hasFocus()) o.push("blur"); } catch (e) {}
  return o.length ? "|" + o.join(",") : ""; }
setTimeout(function pfzGl() { try { const P = TH.WebGLRenderer.prototype; if (P.__pfz) return; const r0 = P.render; P.render = function () { const t = performance.now(); try { return r0.apply(this, arguments); } finally { pfzAdd("gl", performance.now() - t); } }; P.__pfz = 1; } catch (e) { setTimeout(pfzGl, 3000); } }, 1500);
"""
rep("function shEvents(inline) {", JS2 + "function shEvents(inline) {")
open(p, "w").write(s); print("p1198 ok")
