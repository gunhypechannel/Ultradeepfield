# Frame-exact capture of the opening: a virtual clock (performance.now / requestAnimationFrame) stepped 1/30 s per frame, and the game's
# WebAudio rendered offline in lockstep (an OfflineAudioContext suspended at every frame), voices logged at their exact times.
import asyncio, json, sys, subprocess, time, os, base64
from playwright.async_api import async_playwright
SITE='/home/claude/ultradeepfield/docs'; OUT=sys.argv[1]; MAXF=int(sys.argv[2]) if len(sys.argv)>2 else 4800; DPR=float(os.environ.get("DPR","1.5")); FPS=30
os.makedirs(OUT+'/f',exist_ok=True)
INIT = (r"""
(() => { const pn = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window); const V = window.__V = { on: false, t: 0, q: [] };
  performance.now = () => V.on ? V.t : pn();
  window.requestAnimationFrame = cb => { if (!V.on) return raf(cb); V.q.push(cb); return V.q.length; };
  const SR = 44100, LEN = %s; const off = new OfflineAudioContext(2, SR * LEN, SR); window.__off = off; const realSus = off.suspend.bind(off), realRes = off.resume.bind(off);
  off.resume = () => Promise.resolve(); off.suspend = () => Promise.resolve(); off.close = () => Promise.resolve(); Object.defineProperty(off, 'state', { get: () => 'running' });
  window.AudioContext = window.webkitAudioContext = function () { return off; };
  V.start = (fps) => { V.t = pn(); V.t0 = V.t; V.on = true; V.k = 0; V.dt = 1000 / fps; V.sus = []; const q = 128 / SR;
    for (let k = 1; k <= LEN * fps - 2; k++) { const t = Math.round(k / fps / q) * q; V.sus[k] = realSus(t).then(() => { V.at = k; }); }
    V.done = off.startRendering(); return V.sus[1]; };
  V.step = async () => { V.k++; V.t = V.t0 + V.k * V.dt; if (V.sus[V.k]) { realRes(); await V.sus[V.k]; } const c = V.q.splice(0); for (const f of c) { try { f(V.t); } catch (e) {} } return V.k; };
  V.vlog = [];
})();
""" % os.environ.get("ALEN","330"))
async def main():
    srv=subprocess.Popen([sys.executable,"-m","http.server",os.environ.get("PORT","8782"),"-d",SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    try:
      async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
        ctx=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=DPR,is_mobile=True,has_touch=True)
        await ctx.add_init_script(INIT)
        await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
        await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)[:200]))
        await pg.goto("http://localhost:"+os.environ.get("PORT","8782")+"/test2.html",wait_until="domcontentloaded"); await pg.wait_for_timeout(9000)
        # the voices: exact durations, and a speak() that keeps the film's timing on the virtual clock
        print(await pg.evaluate("q => __E(q)", """(async () => { const V = __V, D = V.dur = {}; const LL = Object.values(OPN_L); for (const r in REEL) for (const f of ['win','lose','bridge']) LL.push(...(REEL[r][f] || [])); for (const k in ADV_SAY1) if (/^aet/.test(k)) LL.push(...ADV_SAY1[k]); for (const k in ARCH) if (/^ae_/.test(k)) for (const f of ['adv','def','enc','interp']) { const v = ARCH[k][f]; if (Array.isArray(v)) LL.push(...v); else if (v) LL.push(v); } const KS = new Set(LL.map(l => voiceKey(l))); for (const k in (VOICE.clips || {})) KS.add(k); for (const key of KS) { try { const b = await (await fetch('voice/' + key + '.mp3?v=' + (VOICE.clips[key] || 1))).arrayBuffer(); D[key] = (await __off.decodeAudioData(b)).duration; } catch (e) { D[key] = 0; } }
          speak = function (line) { const key = voiceKey(line); voiceStop(); const d = V.dur[key]; if (!d) return; const a = { paused: false, ended: false, currentTime: .05, pause() { this.paused = true; } }; VOICE.au = a; V.vlog.push([(V.t - V.t0) / 1000, key, d]); voiceTalk(1); a.t0 = V.t; a.d = d;
            const chk = () => { if (VOICE.au !== a || a.paused) return; if (V.t - a.t0 >= a.d * 1000) { a.ended = true; voiceTalk(0); } else V.q.push(chk); }; V.q.push(chk); };
          return Object.keys(D).length + ' voices'; })()"""))
        await pg.evaluate("() => { document.querySelector('#opn [data-op=go]').click(); }"); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => { document.querySelector('#opn .opskip').click(); }"); await pg.wait_for_timeout(3000)
        await pg.evaluate("q => __E(q)", "(()=>{ const b=[...document.querySelectorAll('[data-v],button')].find(x=>x.offsetParent && /solar/i.test(x.outerHTML)); if(b) b.click(); })()"); await pg.wait_for_timeout(6000)
        await pg.evaluate("q => __E(q)", "(()=>{ try{ closeSheet(); }catch(e){} document.querySelectorAll('#celeb').forEach(e=>e.remove()); G.owner=1; })()"); await pg.wait_for_timeout(1500)
        await pg.evaluate("q => __E(q)", "(()=>{ G.fmTier = 0; try { fmPlanetTex(); fmPlanetNrm(); fmCloudTex(); } catch (e) {} })()"); await pg.wait_for_timeout(3000)
        await pg.evaluate("q => __E(q)", "document.head.insertAdjacentHTML('beforeend','<style>.chskip,.opskip{display:none!important}</style>'); __V.start(30); " + (os.environ.get("FILMJS") or ("ACT.filmLab({k:'%s'})" % os.environ.get("FILM","pm"))))
        end=None; t0=time.time(); shl=[]
        for i in range(MAXF):
            shl.append(await pg.evaluate("q => __E(q)", "(async () => { await __V.step(); return G.chr ? G.chr.sh : -1; })()"))
            await pg.screenshot(path=f"{OUT}/f/{i:05d}.jpg",type="jpeg",quality=90)
            if i%30==0:
                st=await pg.evaluate("q => __E(q)", "[!!G.chr, G.chr ? G.chr.sh : -1, view]"); print(i, round(time.time()-t0), st, flush=True)
                if end is None and not st[0]: end=i
            if end is not None and i>=end+45: break
        n=i+1
        # finish the audio and bring it out as 16-bit PCM
        await pg.evaluate("async () => { const V = __V; for (let k = V.k + 1; k < V.sus.length; k++) { /* release every later stop */ } const res = Object.getPrototypeOf(__off).resume; let buf; const p = V.done.then(b => buf = b); while (!buf) { try { await res.call(__off); } catch (e) {} await new Promise(r => setTimeout(r, 5)); } const L = buf.length, c0 = buf.getChannelData(0), c1 = buf.getChannelData(1), I = new Int16Array(L * 2); for (let i = 0; i < L; i++) { I[i * 2] = Math.max(-1, Math.min(1, c0[i])) * 32767; I[i * 2 + 1] = Math.max(-1, Math.min(1, c1[i])) * 32767; } window.__pcm = new Uint8Array(I.buffer); return L; }")
        tot=await pg.evaluate("() => __pcm.length"); CH=4_000_000
        with open(f"{OUT}/synth.raw","wb") as fo:
            for o in range(0,tot,CH):
                s=await pg.evaluate(f"() => {{ let s = ''; const a = __pcm.subarray({o}, {o}+{CH}); for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode.apply(null, a.subarray(i, i + 32768)); return btoa(s); }}")
                fo.write(base64.b64decode(s))
        vlog=await pg.evaluate("() => __V.vlog"); json.dump({"frames":n,"vlog":vlog},open(f"{OUT}/log.json","w")); json.dump(shl,open(f"{OUT}/shots.json","w"))
        print("frames",n,"errs",errs[:5]); await b.close()
    finally: srv.terminate()
asyncio.run(main())
