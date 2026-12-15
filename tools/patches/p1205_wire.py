"""v1205 BOSS AND TITAN FIGHTS PLAY THE BOSS BATTLE THEME (owner: "the bosses and titans should be using the song from aexion
dreadnought battle"). The Aexion fight plays music_boss.mp3 (the v457 boss battle theme). Now every boss fight does: the world
bosses (and their conduits and minions), the super bosses, the season finale fights and every Titan fight (which used the
owner's remix "c" since v1044). Anima keeps his own, the Continuum keeps its theme. While a boss fight is open the Cube and
Convergence event themes stand aside. GAME_V 1205."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1205;", s); assert k == 1
JS = r'''
/* ---------- v1205 every boss and Titan fight plays the boss battle theme ---------- */
function bossFightOf(b) { try { if (!b || b.done) return false; if (pnRiseN(b) === "ANIMA") return false; try { if (cntIn(b)) return false; } catch (e) {} const r = b.r || {};
    if (r.wb || r.sbk || r.omega) return true; try { if (lvxArK(b)) return true; } catch (e) {}
    for (const q of b.Q || []) { const k = q && q.k; if (k && (/^pn_/.test(k) || (typeof WB !== "undefined" && WB[k]) || (typeof SBX !== "undefined" && SBX[k]))) return true; } } catch (e) {} return false; }
const bossBattleOn = () => { try { return !!(AU.ctx && AU.musicOn && !AU.muted && !document.hidden && typeof battle !== "undefined" && battle && bossFightOf(battle)); } catch (e) { return false; } };
titanTrackOf = function () { return null; };
{ const bw0 = bossWant; bossWant = function () { if (bossBattleOn()) return true; return bw0(); }; }
{ const cw0 = cubeWant; cubeWant = function () { if (bossBattleOn()) return false; return cw0(); }; }
try { const vw0 = convWant; convWant = function () { if (bossBattleOn()) return false; return vw0(); }; } catch (e) {}
'''
rep("\nsetTimeout(() => boot((window.claude && window.claude.hot", JS + "\nsetTimeout(() => boot((window.claude && window.claude.hot")
open(p, "w").write(s); print("p1205 ok")
