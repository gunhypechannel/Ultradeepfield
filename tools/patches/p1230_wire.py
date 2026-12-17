"""v1230 THE GALAXY'S FIRST OPEN WITHOUT THE FREEZE (Fold report, v1222: 1.6 s, 0.9 s and 1.1 s right after opening the map from the base).
Two causes:
1. The shader pacing (v530) only counted the time spent linking new programs. A material's first draw also uploads its textures and sets up
   its uniforms, and on Android nothing capped how many new programs one frame could start. Now the whole cost of a material's first draw
   counts toward the frame's budget, and Android phones start at most 3 new programs a frame (iPhones keep 2).
2. The warm-up's model jobs compiled a whole model type in one go (renderer.compile over all of its materials: the unattributed 0.8 s long
   tasks). Each model's materials are now compiled one at a time, at most ~24 ms a step, carrying on in the next step."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1230;", s); assert k == 1
rep('r.pace = { scene: null, ms: 30, used: 0, skips: 0, n: 0, max: IOS ? 2 : 0 };',
    'r.pace = { scene: null, ms: 30, used: 0, skips: 0, n: 0, max: IOS ? 2 : ANDROID ? 3 : 0 }; /* v1230 Android: at most 3 */')
rep('const l0 = links, t0 = paced ? performance.now() : 0, res = rbd.apply(this, arguments); if (mat) seen.add(mat); if (paced && links > l0) { B.used += performance.now() - t0; B.n += links - l0; } return res; };',
    'const l0 = links, nw = !!mat && !seen.has(mat), t0 = paced ? performance.now() : 0, res = rbd.apply(this, arguments); if (mat) seen.add(mat); if (paced && (links > l0 || nw)) B.used += performance.now() - t0; if (paced && links > l0) B.n += links - l0; return res; }; /* v1230 a first draw\'s texture uploads count too */')
rep('''  const one = mk => J.push(() => { const W2 = G3; if (!W2) return; const tmp = []; try { const o = mk(W2); for (const g of [].concat(o || [])) { const gg = g && g.grp ? g.grp : g; if (gg) { tmp.push(gg); if (!gg.parent) W2.scene.add(gg); } }
      for (const g of tmp) { g.visible = true; g.position.set(W2.cam.tx, W2.cam.ty, W2.cam.tz); } W2.renderer.compile(W2.scene, W2.camera); } catch (e) {} for (const g of tmp) W2.scene.remove(g); });''',
    '''  const warmWs = W2 => { if (W2.warmWs) return W2.warmWs; const ws = new TH.Scene(); ws.fog = W2.scene.fog || null; ws.environment = W2.scene.environment || null;
    W2.scene.traverse(o => { if (o.isLight) { try { const c = o.clone(false); ws.add(c); if (c.target) ws.add(c.target); } catch (e) {} } }); return (W2.warmWs = ws); }; /* renderer.compile compiles every material of the scene it is given, so each step gets a scene of its own */
  /* v1230 one material at a time, ~24 ms a step at most; the rest carries on in the next step (was the whole model in one compile: 0.8 s) */
  const one = mk => J.push(() => { const W2 = G3; if (!W2) return; const tmp = []; try { const o = mk(W2); for (const g of [].concat(o || [])) { const gg = g && g.grp ? g.grp : g; if (gg) { tmp.push(gg); if (!gg.parent) W2.scene.add(gg); } } } catch (e) {}
      const parts = [], byM = new Map(); for (const g of tmp) { g.visible = true; g.position.set(W2.cam.tx, W2.cam.ty, W2.cam.tz); g.traverse(x => { if (x.material && (x.isMesh || x.isPoints || x.isLine || x.isSprite)) { const k = [].concat(x.material)[0]; if (!byM.has(k)) { byM.set(k, []); parts.push(k); } byM.get(k).push([x, x.visible]); x.visible = false; } }); }
      const done = () => { for (const g of tmp) W2.scene.remove(g); };
      const run = () => { const W3 = G3; if (W3 !== W2) { done(); return; } const t0 = performance.now();
        const ws = warmWs(W2); while (parts.length && performance.now() - t0 < 24) { const L = byM.get(parts.shift()); if (W2.renderer.properties.get([].concat(L[0][0].material)[0]).program) continue;
          const back = L.map(([x, v]) => { const par = x.parent; x.visible = v; ws.add(x); return [x, par]; }); try { W2.renderer.compile(ws, W2.camera); } catch (e) {} for (const [x, par] of back) { ws.remove(x); if (par) par.add(x); x.visible = false; } }
        if (parts.length && W2.warmQ) W2.warmQ.unshift(run); else done(); };
      run(); });''')
open(p, "w").write(s); print("p1230 ok")
