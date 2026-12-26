"""Measure every Titan as drawn in a battle: python3 tools/qa/titan_measure.py BUILD_HTML OUT_DIR SIZE [keys,comma]
BUILD_HTML = a test2.html (window.__E exposed); SIZE = phone | fold | pc | shortpc. Writes OUT_DIR/<key>.jpg and OUT_DIR/m_<first key>.json.
box = the solid pixels of the Titan (alpha > 110) drawn alone on a blank canvas at its live place and size, in CSS px."""
import asyncio, functools, http.server, json, os, sys, threading, time
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SIZES = {"phone": (412, 915, 2, True), "fold": (884, 1030, 2.1, True), "pc": (1280, 720, 1, False), "shortpc": (1700, 560, 1, False)}
ALL = "sol ves nex xer aur aurs shv shvf qtz qtzf tha ifx ifxf niv niva vor vora cq cqf".split()
HTML, OUT, SZ = sys.argv[1:4]; KEYS = sys.argv[4].split(",") if len(sys.argv) > 4 else ALL; W, H, DPR, MOB = SIZES[SZ]
os.makedirs(OUT, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=os.path.join(ROOT, "docs"))); threading.Thread(target=srv.serve_forever, daemon=True).start()
PORT = srv.server_address[1]
HOOK = r"""(() => { celebrate = () => {}; window.__TM = {}; const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); if (window.__TM.want && r) { window.__TM.want = 0;
  try { const c = document.createElement('canvas'), k = ctx.canvas; c.width = k.width; c.height = k.height; const x = c.getContext('2d', { willReadFrequently: true }); x.setTransform(ctx.getTransform()); /* only the model's own picture (2:1): no aura, beams or sparks */
    const D0 = x.drawImage, no = () => {}; x.drawImage = function (im, ...a) { if (a.length === 4 && Math.abs(Math.abs(a[2] / a[3]) - 2) < .03) { x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; D0.call(x, im, ...a); window.__TM.n = (window.__TM.n || 0) + 1; } }; for (const f of ['fill', 'stroke', 'fillRect', 'strokeRect', 'fillText', 'strokeText', 'clearRect']) x[f] = no;
    s0(x, b, q, i, cx, cy, Lr, T, real);
    const d = x.getImageData(0, 0, c.width, c.height).data, nx = new Uint32Array(c.width), ny = new Uint32Array(c.height); let n = 0; for (let y = 0; y < c.height; y++) for (let X = 0; X < c.width; X++) if (d[(y * c.width + X) * 4 + 3] > 110) { nx[X]++; ny[y]++; n++; }
    const cut = (a, f) => { let s = 0, l = 0, h = a.length - 1; while (l < h && (s += a[l]) < f) l++; s = 0; while (h > l && (s += a[h]) < f) h--; return [l, h]; }; const f = n * .004, bx = cut(nx, f), by = cut(ny, f), R = k.getBoundingClientRect(), sx = R.width / c.width, sy = R.height / c.height;
    window.__TM.box = n ? [R.left + bx[0] * sx, R.top + by[0] * sy, R.left + bx[1] * sx, R.top + by[1] * sy].map(v => Math.round(v)) : null; window.__TM.on = [k.id || k.className, c.width, c.height]; window.__TM.fill = PN_FILL[q.k] && [PN_FILL[q.k].fx, PN_FILL[q.k].fy].map(v => +v.toFixed(3)); window.__TM.tk = b.tk26; } catch (e) { window.__TM.err = String(e); } } return r; }; return 1; })()"""
START = r"""(() => { G.owner = 1; try { closeSheet(); } catch (e) {} document.querySelectorAll('#celeb,#adv').forEach(e => e.remove()); const K = 'pn_%s'; window.__TM.box = null; window.__TM.err = null; let F = null; for (const D of PN_DEF) for (const f of D.forms) if (f.m === K) F = f; const esc = Object.assign({}, F && F.esc);
  const { res } = wbFightRise(() => stacksOf(STRESS_FLEET, techOf(null), G.me), () => stacksOf(Object.assign({ [K]: 1 }, esc), { wbSh: 1 }, 'wboss'), K, 1);
  const rep = mkRep({ at: now(), kind: 'attack', test: 1, title: 'Titan size ' + K, aUids: [G.me], aName: 'Test Fleet', dName: K, mon: K, pirate: true, lvl: 25, ptype: 'gas', fortL: 0, alien: true, start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) }); playBattle(rep); return res.rounds.length; })()"""
READ = r"""(() => { const b = battle, P = b && b.l25, o = { tm: window.__TM }; if (P && P.u) { const k = document.querySelector('#bcv'), R = k.getBoundingClientRect(), sx = R.width / P.W, sy = R.height / P.H; o.top = R.top + P.top * sy; o.bot = R.top + P.bot * sy; o.vert = P.vert; o.sc = [];
  const seen = new Set(); for (const i in P.u) { const e = P.u[i], q = b.Q[i]; if (seen.has(e)) continue; seen.add(e); const g = b.geo && b.geo[i], L = g && g.L ? g.L * (e.dk || 1) : (e.w || 0); o.sc.push([q.side, q.k, Math.round(R.left + e.x * sx), Math.round(R.top + e.y * sy), Math.round((e.w || L) * sx), Math.round((e.h || 0) * sy)]); } } return JSON.stringify(o); })()"""
async def main():
    t0 = time.time(); res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] if os.name == "nt" and not os.environ.get("SW") else ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        ctx = await b.new_context(viewport={"width": W, "height": H}, device_scale_factor=DPR, is_mobile=MOB, has_touch=MOB)
        async def page(r): await r.fulfill(status=200, content_type="text/html; charset=utf-8", body=open(HTML, encoding="utf-8").read())
        await ctx.route("**/test2.html", page)
        await ctx.route("https://cdnjs.cloudflare.com/**", lambda r: r.fulfill(status=200, content_type="application/javascript", body=open("/tmp/poses/three.min.js", encoding="utf-8").read()))
        for u in ("https://www.gstatic.com/**", "https://cdn.jsdelivr.net/**", "https://fonts.g*/**"): await ctx.route(u, lambda r: r.abort())
        pg = await ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        ev = lambda js: pg.evaluate("q => { const r = __E(q); return r && r.then ? 1 : r; }", js)
        await pg.goto(f"http://127.0.0.1:{PORT}/test2.html", wait_until="domcontentloaded"); await pg.wait_for_timeout(7000)
        await pg.evaluate("() => document.querySelector('#opn [data-op=go]')?.click()"); await pg.wait_for_timeout(2000)
        await pg.evaluate("() => document.querySelector('#opn .opskip')?.click()"); await pg.wait_for_timeout(3000)
        await ev(open(os.path.join(ROOT, "tools/harness/state.js"), encoding="utf-8").read()); await ev(HOOK)
        print(SZ, "ready", round(time.time() - t0, 1), await ev("(()=>{const c=document.createElement('canvas').getContext('webgl'),e=c.getExtension('WEBGL_debug_renderer_info');return GAME_V+' '+c.getParameter(e.UNMASKED_RENDERER_WEBGL)})()"), flush=True)
        for k in KEYS:
            try:
                await ev(START % k); last = None; t1 = time.time(); m = {}
                while time.time() - t1 < 14:   # until its measured box holds still (the fit settles over many frames, the models load on demand)
                    await pg.wait_for_timeout(1500); await ev("window.__TM.want = 1"); await pg.wait_for_timeout(350); m = json.loads(await ev(READ)); bx = m["tm"].get("box")
                    if bx and last and "top" in m and max(abs(a - c) for a, c in zip(bx, last)) <= max(6, .04 * (bx[3] - bx[1])) and time.time() - t1 > 5: break
                    last = bx
                m["t"] = round(time.time() - t1, 1); await pg.screenshot(path=f"{OUT}/{k}.jpg", type="jpeg", quality=85); res[k] = m
                bx = m["tm"].get("box"); print(k, bx and [bx[2] - bx[0], bx[3] - bx[1]], bx, "field", round(m.get("top", 0)), round(m.get("bot", 0)), m["tm"].get("fill"), "k", m["tm"].get("tk"), m["tm"].get("on"), m["tm"].get("err"), m["t"], "s", flush=True)
            except Exception as e: print(k, "ERR", str(e)[:300], flush=True)
        json.dump(res, open(f"{OUT}/m_{KEYS[0]}.json", "w")); print("errs", errs[:6], round(time.time() - t0, 1), "s"); await b.close()
asyncio.run(main())
