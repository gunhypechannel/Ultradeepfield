"""v1247 QUETZALCOATL'S BATTLE SCREEN, from the owner's iPhone screenshot (form 1, "What is going on with this?"):
- A big soft grey-white blob hung over the top half of the fight: his entrance (bursting out of a storm cloud: nine dark cloud puffs and a
  white eye glow, 2.2 s) ran on the battle clock, which sits at 0 while the intro waits for ship renders and her opening line, so the cloud
  froze at its fullest for the whole intro. It now runs on the real clock from when the fight opens (and again on a rewind to the start).
- The Advisor's battle line sat over the battle's control buttons: she is now placed just above them in a fight.
- Back covered Log on an iPhone: Back follows the header's real height (taller under the notch), Log used a fixed 13%; Log now follows it too.
- Her fight lines (v1242) were shown, then taken down within a second by the check that hides her in battles; a fight line now stays for its
  full length (up to 12 s, its own timer still ends it)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1247;", s); assert k == 1
rep('const ent = T < 2.2 ? T / 2.2 : 1; if (T < .4 && !QZS.ent) {',
    'const nw = performance.now(); if (QZS.entB !== b || (QZS.entT > 1 && T < .1)) { QZS.entB = b; QZS.entW = nw; QZS.ent = 0; } QZS.entT = T; const eT = b ? (nw - QZS.entW) / 1000 : T; /* v1246 the entrance on the real clock: the battle clock waits at 0 through the intro, which held his storm cloud at its fullest as a still grey blob */ const ent = eT < 2.2 ? eT / 2.2 : 1; if (eT < .4 && !QZS.ent) {')
rep('.bev{position:absolute;left:10px;top:calc(13% + 56px);', '.bev{position:absolute;left:10px;top:calc(var(--bht,13%) + 58px);')
rep('if (dr) { w.style.top = "auto"; w.style.bottom = Math.max(8, innerHeight - dr.getBoundingClientRect().top + 16) + "px"; } /* v339',
    'if (dr) { w.style.top = "auto"; w.style.bottom = Math.max(8, innerHeight - dr.getBoundingClientRect().top + 16) + "px"; } { const bc = battle && $(".battle .bctl"); if (bc && bc.offsetParent) { w.style.top = "auto"; w.style.bottom = Math.max(8, innerHeight - bc.getBoundingClientRect().top + 8) + "px"; } } /* v1246 in a fight, above its buttons */ /* v339')
rep('if (tutOn() || advTapped() || G.advPass || (battle && force === 1)) return base(line, force);',
    'if (tutOn() || advTapped() || G.advPass || (battle && force === 1)) { const r0 = base(line, force); if (battle && force === 1) G.advFightAt = performance.now(); return r0; }')
rep('if (h && h.classList.contains("on")) { if ($("#adv") || battle || $("#celeb")) {',
    'if (h && h.classList.contains("on")) { if ($("#adv") || (battle && !(performance.now() - (G.advFightAt || -1e9) < 12000 && G.advFightB === battle)) || $("#celeb")) { /* v1246 a fight line stays up (it was taken down within a second) */')
rep('G.advFightAt = performance.now(); return r0; }', 'G.advFightAt = performance.now(), G.advFightB = battle; return r0; }')
open(p, "w").write(s); print("p1246 ok")
