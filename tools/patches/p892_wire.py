# v892: the Great Stars are a permanent part of the map (every season, for everyone), and the Rim Lanterns: the five binary suns beyond the
# edge remastered as full Great-Star bodies, named, tappable, in the Finder, the first lights the Choir puts out.
import sys, os
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 891;", "const GAME_V = 892;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
rep('const gsOn = () => gsPrevOn() || !!(G.flags && G.flags.gs) || hvBrings(); /* v884 the harvest needs its stars */', 'const gsOn = () => true; /* v892 the Great Stars are part of the map, every season (owner) */')
rep('s.userData = { c, f, rad }; grp.add(s); return s; };', 's.userData = { c, f, rad }; binRemaster(s, col, rad, additive, binaries.length, grp.children.length); /* v892 */ grp.add(s); return s; };')
rep('  for (const b of W.binaries || []) {\n    const T2 = reduced ? 0 : t,', '  for (const b of W.binaries || []) { try { binTick(W, b, t); } catch (e) {} /* v892 */\n    const T2 = reduced ? 0 : t,')
rep('  try { gsHits(W, proj, cp, k, lbl, hits, T); } catch (e) {} /* v882 */', '  try { gsHits(W, proj, cp, k, lbl, hits, T); } catch (e) {} /* v882 */ try { binHits(W, proj, cp, k, lbl, hits); } catch (e) {} /* v892 */')
rep('  if (best && best.gs != null) { ACT.gstar({ id: best.gs, nofly: 1 }); return; } /* v882 */', '  if (best && best.gs != null) { ACT.gstar({ id: best.gs, nofly: 1 }); return; } /* v882 */\n  if (best && best.bin != null) { openSheet({ type: "binsun", i: best.bin }); return; } /* v892 */')
rep('cubepick: shCubePick', 'cubepick: shCubePick, binsun: shBinSun')
rep('  gstar: d => {', '  binSun: d => openSheet({ type: "binsun", i: +d.i }), binGo: d => binGo(+d.i), /* v892 */\n  gstar: d => {')
# the Finder: the Lanterns under the twelve
rep('      <button class="btn ghost wide" data-act="gsList">Holders and rankings</button>', '''      <h3 style="margin-top:14px;color:#ffe9c0">✧ The Rim Lanterns</h3><p class="note">${esc(BIN_LORE)}</p><div class="list">${BIN_DEF.map((B, i) => { const [k2, tx] = binState(i, T); return `<button class="tgt" data-act="binSun" data-i="${i}"><span style="flex:1;min-width:0;text-align:left"><span class="nm">✧ ${esc(B.n)}</span><br><span class="sub">${esc(B.s)} · beyond the Rim</span></span><span class="pill${k2 === "lit" ? " amb" : ""}" style="flex:none;width:auto">${esc(tx)}</span></button>`; }).join("")}</div>
      <button class="btn ghost wide" data-act="gsList">Holders and rankings</button>''')
rep('The twelve Great Stars, two in every layer.', 'The twelve Great Stars, two in every layer, and the five Rim Lanterns beyond the edge.')
# the dark galaxy leaves the Lanterns' new bodies to binTick
rep("(W.binaries || []).forEach((b, i) => { const k = clamp((.3 + i * .11 - D) / .06, 0, 1); b.grp.visible = k > .01; b.grp.traverse(o => { const m = o.material; if (!m) return;",
    "(W.binaries || []).forEach((b, i) => { const k = clamp((.3 + i * .11 - D) / .06, 0, 1); b.gdk = k; b.grp.visible = k > .01; b.grp.traverse(o => { const m = o.material; if (!m || o.userData.gsSkip) return;")
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p892_bin.js") + '/* the blueprint, recovered from the Sovereign\'s wreck */')
rep(".gsft img{", ".binst{display:inline-block;margin:4px 0 8px;padding:4px 10px;border-radius:99px;border:1px solid #ffe9c0;color:#ffe9c0;font-weight:700}.binst.dim{border-color:#b89aff;color:#cdbdff}.binst.dark{border-color:#666;color:#999}\n.gsft img{")
open(f, "w", encoding="utf-8").write(s); print("ok v892")
