"""v1249 BATTLE FREEZES, PART 3 (Fold report on v1247: four 0.8-1.1 s battle frames in one session, each beside a 200-400 ms "bake"):
- During a running battle the picture queue still baked pictures for whatever sat behind the battle (the report or page it was opened from),
  one 3D render at a time, 200-400 ms each on the Fold. Pictures outside the battle now wait until the battle ends (the battle's own intro
  pictures still bake as before).
- The freeze reports name more of the battle's drawing (its sides, the light layer's begin and flush), so any freeze left says where it is."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1249;", s); assert k == 1
rep('const ART_Q = []', 'const ART_Q = [], ART_LATER = []')
rep('const [cv, mk, dr] = it; if (!cv.isConnected) queueArt.lost = 1;',
    'const [cv, mk, dr] = it; if (live && cv.isConnected && typeof cv.closest === "function" && !cv.closest("#battle")) { ART_LATER.push(it); continue; } /* v1249 not during a fight */ if (!cv.isConnected) queueArt.lost = 1;')
rep('try { drawBattle = T("bdraw", drawBattle); } catch (e) {}',
    'try { drawBattle = T("bdraw", drawBattle); } catch (e) {} try { drawSide = T("bside", drawSide); bglFlush = T("bglflush", bglFlush); bglBegin = T("bglbegin", bglBegin); } catch (e) {}')
rep('function queueArt(c, make, draw) {',
    'setInterval(() => { try { if (ART_LATER.length && !(battle && !(battle.intro > 0))) { const L = ART_LATER.splice(0); for (const it of L) if (it[0].isConnected) queueArt(it[0], it[1], it[2]); } } catch (e) {} }, 1000); /* v1249 the pictures held back during a fight */\nfunction queueArt(c, make, draw) {')
open(p, "w").write(s); print("p1249 ok")
