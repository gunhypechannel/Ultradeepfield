# Frame-exact capture of the opening: a virtual clock (performance.now / requestAnimationFrame) stepped 1/30 s per frame, and the game's
# WebAudio rendered offline in lockstep (an OfflineAudioContext suspended at every frame), voices logged at their exact times.
import asyncio, json, sys, subprocess, time, os, base64
from playwright.async_api import async_playwright
SITE='/home/claude/ultradeepfield/docs'; OUT=sys.argv[1]; MAXF=int(sys.argv[2]) if len(sys.argv)>2 else 4800; DPR=1; FPS=30
os.makedirs(OUT+'/f',exist_ok=True)
INIT = r"""
(() => { const pn = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window); const V = window.__V = { on: false, t: 0, q: [] };
  performance.now = () => V.on ? V.t : pn();
  window.requestAnimationFrame = cb => { if (!V.on) return raf(cb); V.q.push(cb); return V.q.length; };
  const SR = 44100, LEN = 190; const off = new OfflineAudioContext(2, SR * LEN, SR); window.__off = off; const realSus = off.suspend.bind(off), realRes = off.resume.bind(off);
  off.resume = () => Promise.resolve(); off.suspend = () => Promise.resolve(); off.close = () => Promise.resolve(); Object.defineProperty(off, 'state', { get: () => 'running' });
  window.AudioContext = window.webkitAudioContext = function () { return off; };
  V.start = (fps) => { V.t = pn(); V.t0 = V.t; V.on = true; V.k = 0; V.dt = 1000 / fps; V.sus = []; const q = 128 / SR;
    for (let k = 1; k <= LEN * fps - 2; k++) { const t = Math.round(k / fps / q) * q; V.sus[k] = realSus(t).then(() => { V.at = k; }); }
    V.done = off.startRendering(); return V.sus[1]; };
  V.step = async () => { V.k++; V.t = V.t0 + V.k * V.dt; if (V.sus[V.k]) { realRes(); await V.sus[V.k]; } const c = V.q.splice(0); for (const f of c) { try { f(V.t); } catch (e) {} } return V.k; };
  V.vlog = [];
})();
"""
async def main():
    srv=subprocess.Popen([sys.executable,"-m","http.server","8881","-d",SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    try:
      async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
        ctx=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=DPR,is_mobile=True,has_touch=True)
        await ctx.add_init_script(INIT)
        await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
        await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)[:200]))
        await pg.goto("http://localhost:"+"8881"+"/test2.html",wait_until="domcontentloaded"); await pg.wait_for_timeout(9000)
        # the voices: exact durations, and a speak() that keeps the film's timing on the virtual clock
        print(await pg.evaluate("q => __E(q)", """(async () => { const V = __V, D = V.dur = {}; const LL = Object.values(OPN_L); for (const r in REEL) for (const f of ['win','lose','bridge']) LL.push(...(REEL[r][f] || [])); for (const ln of LL) { const key = voiceKey(ln); try { const b = await (await fetch('voice/' + key + '.mp3?v=' + (VOICE.clips[key] || 1))).arrayBuffer(); D[key] = (await __off.decodeAudioData(b)).duration; } catch (e) { D[key] = 0; } }
          speak = function (line) { const key = voiceKey(line); voiceStop(); const d = V.dur[key]; if (!d) return; const a = { paused: false, ended: false, currentTime: .05, pause() { this.paused = true; } }; VOICE.au = a; V.vlog.push([(V.t - V.t0) / 1000, key, d]); voiceTalk(1); a.t0 = V.t; a.d = d;
            const chk = () => { if (VOICE.au !== a || a.paused) return; if (V.t - a.t0 >= a.d * 1000) { a.ended = true; voiceTalk(0); } else V.q.push(chk); }; V.q.push(chk); };
          return Object.keys(D).length + ' voices'; })()"""))
        await pg.evaluate("() => { document.querySelector('#opn [data-op=go]').click(); }"); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => { document.querySelector('#opn .opskip').click(); }"); await pg.wait_for_timeout(3000)
        await pg.evaluate("q => __E(q)", "(()=>{ const b=[...document.querySelectorAll('[data-v],button')].find(x=>x.offsetParent && /solar/i.test(x.outerHTML)); if(b) b.click(); })()"); await pg.wait_for_timeout(6000)
        await pg.evaluate("q => __E(q)", "(()=>{ try{ closeSheet(); }catch(e){} document.querySelectorAll('#celeb').forEach(e=>e.remove()); G.owner=1; })()"); await pg.wait_for_timeout(1500)
        K=os.environ.get("BK","pn_qtz"); N=int(os.environ.get("NF","120"))
        r=await pg.evaluate("q => __E(q)", """(async () => { G.owner=1; closeSheet(); const K='%s'; const n0 = /^pn_/.test(K) ? 1 : 20;
  const { res, rise } = wbFightRise(() => stacksOf(STRESS_FLEET, techOf(null), G.me), () => stacksOf({ [K]: n0 }, { wbSh: 1 }, "wboss"), K, n0);
  const rep = mkRep({ at: now(), kind: "attack", test: 1, title: "Flicker test " + K, aUids: [G.me], aName: "Test Fleet", dName: K, mon: K, pirate: true, lvl: 25, ptype: "gas", fortL: 0, alien: true, start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  playBattle(rep); return [res.rounds && res.rounds.length, res.winner]; })()""" % K)
        print('rep', r, flush=True); os.makedirs(OUT,exist_ok=True); await pg.wait_for_timeout(int(os.environ.get("W0","6000")))
        import time as _t, io
        from PIL import Image
        cdp=await ctx.new_cdp_session(pg); fr=[]
        async def on(ev):
            try:
                im=Image.open(io.BytesIO(base64.b64decode(ev["data"]))).convert("L"); w,h=im.size; im=im.crop((0,int(h*.13),w,int(h*.82)))
                fr.append((ev["metadata"]["timestamp"], sum(im.getdata())/ (im.size[0]*im.size[1])))
            except Exception as e: pass
            await cdp.send("Page.screencastFrameAck",{"sessionId":ev["sessionId"]})
        cdp.on("Page.screencastFrame", lambda ev: asyncio.ensure_future(on(ev)))
        await cdp.send("Page.startScreencast",{"format":"jpeg","quality":50,"maxWidth":160,"maxHeight":340,"everyNthFrame":1})
        await pg.wait_for_timeout(int(os.environ.get("DUR","25000")))
        await cdp.send("Page.stopScreencast")
        json.dump(fr,open(OUT+"/lum.json","w")); d=[abs(fr[i+1][1]-fr[i][1]) for i in range(len(fr)-1)]
        print("frames",len(fr),"dur",round(fr[-1][0]-fr[0][0],1) if fr else 0,"jumps>6",sum(x>6 for x in d),"jumps>12",sum(x>12 for x in d),"max",round(max(d),1) if d else 0, flush=True)
        print('errs', errs[:6])
    finally: srv.kill()
asyncio.run(main())
