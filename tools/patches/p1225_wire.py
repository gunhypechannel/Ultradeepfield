"""v1225 A NEW SKIN SHOWS ON THE PLANET PAGE STRAIGHT AWAY (found while testing v1223).
Swapping a world's skin with its planet page open could leave the page's globe on the planet's own surface: the page redrew while the new
skin was loading, so the bake for the new look was queued for the canvas that had just been replaced. The new canvas was marked as
waiting for that bake (_pend) and was never painted, and needDraw kept skipping it. Now a card still waiting on a bake that has finished
(or that no longer exists) is painted or re-queued on the next pass, and a finished bake also paints any other copy of that card on
screen. GAME_V 1225."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1225;", s); assert k == 1
rep('const p = G.byId[c.dataset.pc]; if (!p) return; const S0 = studio(), key = S0 ? pArtKey(p) : "", kk = needDraw(c, key); if (!kk) return;',
    'const p = G.byId[c.dataset.pc]; if (!p) return; const S0 = studio(), key = S0 ? pArtKey(p) : ""; let kk = needDraw(c, key);\n'
    '    /* v1225: a card waiting on a bake that has finished, or that ran for the canvas this one replaced, is painted (or queued again) now */\n'
    '    if (!kk && S0 && c._pend && c._dk !== c._pend && c._pend.endsWith("|" + key) && (S0.cache[key] || !ART_PEND.has(key))) kk = c._pend;\n'
    '    if (!kk) return;')
rep('queueArt(c, () => planetArt(p), (cv, a) => { put(cv, a); cv._dk = kk; cv._pend = null; }); }',
    'queueArt(c, () => planetArt(p), (cv, a) => { put(cv, a); cv._dk = kk; cv._pend = null;\n'
    '      document.querySelectorAll("canvas[data-pc]").forEach(c2 => { if (c2 !== cv && c2._pend === kk) { put(c2, a); c2._dk = kk; c2._pend = null; } }); }); }')
rep('do { const it = ART_Q.shift(); if (!it) { artBusy = false; ART_PEND.clear(); return; } const [cv, mk, dr] = it; if (cv.isConnected) {',
    'do { const it = ART_Q.shift(); if (!it) { artBusy = false; ART_PEND.clear(); if (queueArt.lost) { queueArt.lost = 0; setTimeout(() => { try { thumbs(document); } catch (e) {} }, 0); } return; } const [cv, mk, dr] = it; if (!cv.isConnected) queueArt.lost = 1; /* v1225: a bake skipped for a replaced canvas: look again once the queue is empty */ else {')
open(p, "w").write(s); print("p1224 ok")
