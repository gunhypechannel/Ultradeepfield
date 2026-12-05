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
    srv=subprocess.Popen([sys.executable,"-m","http.server","8851","-d",SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    try:
      async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
        ctx=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=DPR,is_mobile=True,has_touch=True)
        await ctx.add_init_script(INIT)
        await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
        await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)[:200]))
        await pg.goto("http://localhost:"+"8851"+"/test2.html",wait_until="domcontentloaded"); await pg.wait_for_timeout(9000)
        # the voices: exact durations, and a speak() that keeps the film's timing on the virtual clock
        print(await pg.evaluate("q => __E(q)", """(async () => { const V = __V, D = V.dur = {}; const LL = Object.values(OPN_L); for (const r in REEL) for (const f of ['win','lose','bridge']) LL.push(...(REEL[r][f] || [])); for (const ln of LL) { const key = voiceKey(ln); try { const b = await (await fetch('voice/' + key + '.mp3?v=' + (VOICE.clips[key] || 1))).arrayBuffer(); D[key] = (await __off.decodeAudioData(b)).duration; } catch (e) { D[key] = 0; } }
          speak = function (line) { const key = voiceKey(line); voiceStop(); const d = V.dur[key]; if (!d) return; const a = { paused: false, ended: false, currentTime: .05, pause() { this.paused = true; } }; VOICE.au = a; V.vlog.push([(V.t - V.t0) / 1000, key, d]); voiceTalk(1); a.t0 = V.t; a.d = d;
            const chk = () => { if (VOICE.au !== a || a.paused) return; if (V.t - a.t0 >= a.d * 1000) { a.ended = true; voiceTalk(0); } else V.q.push(chk); }; V.q.push(chk); };
          return Object.keys(D).length + ' voices'; })()"""))
        await pg.evaluate("() => { document.querySelector('#opn [data-op=go]').click(); }"); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => { document.querySelector('#opn .opskip').click(); }"); await pg.wait_for_timeout(3000)
        await pg.evaluate("q => __E(q)", "(()=>{ const b=[...document.querySelectorAll('[data-v],button')].find(x=>x.offsetParent && /solar/i.test(x.outerHTML)); if(b) b.click(); })()"); await pg.wait_for_timeout(6000)
        await pg.evaluate("q => __E(q)", "(()=>{ try{ closeSheet(); }catch(e){} document.querySelectorAll('#celeb').forEach(e=>e.remove()); G.owner=1; })()"); await pg.wait_for_timeout(1500)
        await pg.evaluate("q => __E(q)", "document.head.insertAdjacentHTML('beforeend','<style>.chskip,.opskip{display:none!important}</style>'); G.fmTier = 0; ACT.filmLab({k:'pm'})"); await pg.wait_for_timeout(9000)
        os.makedirs(OUT,exist_ok=True)
        for sid0 in os.environ.get("SH","scout").split(","):
          print(await pg.evaluate("q => __E(q)", "(()=>{ const O=G.chr; if(!O) return 'gone'; const i=O.F.shots.findIndex(s=>s.id==='%s'); O.sh=i-1; chrNext(); return O.F.shots[O.sh].id+' '+O.F.shots.length; })()" % sid0))
          for j in range(int(os.environ.get("NS","6"))):
            await pg.wait_for_timeout(int(os.environ.get("WAIT","2500")))
            info=await pg.evaluate("q => __E(q)", "(()=>{ const O=G.chr; const S=O.scout; return [O.F.shots[O.sh].id, O.st.toFixed(1), S? (S.t0!=null? (O.st-S.t0).toFixed(1):'n'):'none', (O.pm&&O.pm.multi)?'multi':'old', S&&S.grp.children.length, S&&S.grp.visible, S&&[S.grp.position.x,S.grp.position.y,S.grp.position.z].map(v=>v.toFixed(0)).join('/'), S&&S.grp.scale.x.toFixed(2), O.W.camera.position.toArray().map(v=>v.toFixed(0)).join('/'), S&&S.b.toArray().map(v=>v.toFixed(0)).join('/'), S&&S.land.map(v=>v.toFixed(0)).join('/'), O.sets.nh.scale.x, O.sets.nh.position.toArray().join('/'), S&&S.grp.position.clone().project(O.W.camera).toArray().map(v=>v.toFixed(2)).join('/'), S&&S.mats.map(m=>m.type+(m.isShaderMaterial?'S':'')+(m.onBeforeCompile?'obc':'')).join(','), S&&S.grp.children.map(c=>c.type+':'+c.layers.mask).join(',')].join(' '); })()")
            await pg.screenshot(path=f"{OUT}/{sid0}_{j}.jpg",type="jpeg",quality=80); print(j,info,flush=True)
        print('errs', errs[:6])
    finally: srv.kill()
asyncio.run(main())
