"""v1231 THE OMENS, PHASE A (continuity fixes that change no lore and no dates).
1. Seasons 2 and 3 showed each other's map story: arcCyc mapped prologue season si to arc 100 + si, but the arcs are keyed by content
   (101 = the Countdown's clock round the Void, 102 = the Signal from Nhal and Sora) and the seasons run Omens, Signal, Countdown
   (PRO_COS 10, 13, 11). The Keeper/Captain transmissions, the Architect Logs and the Commander's Log follow the arc, so all of them were
   swapped too. Now season 2 plays arc 102 and season 3 arc 101, the order the films library already uses.
2. The omen Archive pages carried a stored "Season N · week M" written for four omens a season (Omen 5 said Season 2 during Season 1).
   The label is now worked out from the omen calendar (omStart)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1231;", s); assert k == 1
rep('const arcCyc = si => si < 0 ? -1 : si < PRO ? 100 + si : seaCyc(si);',
    'const arcCyc = si => si < 0 ? -1 : si < PRO ? [100, 102, 101][si] : seaCyc(si); /* v1231 the arcs are keyed by story: 101 the Countdown, 102 the Signal; the seasons run Omens, Signal, Countdown */')
rep('const OMEN_ARC = { lev: "o_1", brd: "o_2", krk: "o_3", wym: "o_4", aex: "o_5", vae: "o_6", khz: "o_7", med: "o_8", cube: "o_9", seal: "o_10", abyss: "o_11", sig: "o_12" }, omArc = k => OMEN_ARC[k] || "o_1";',
    'const OMEN_ARC = { lev: "o_1", brd: "o_2", krk: "o_3", wym: "o_4", aex: "o_5", vae: "o_6", khz: "o_7", med: "o_8", cube: "o_9", seal: "o_10", abyss: "o_11", sig: "o_12" }, omArc = k => OMEN_ARC[k] || "o_1";\n'
    '/* v1231 an omen page\'s "Season N · week M" comes from the omen calendar, not a stored label */\n'
    'setTimeout(() => { try { OMEN_K.forEach((k, j) => { const E = ARCH[omArc(k)]; if (E) Object.defineProperty(E, "era", { configurable: true, enumerable: true, get() { try { const t = omStart(j), si = Math.floor((t - VP_BASE) / VP_LEN); return `Season ${si + 1} · week ${Math.floor((t - VP_BASE - si * VP_LEN) / WEEK) + 1}`; } catch (e) { return ""; } } }); }); } catch (e) {} }, 0);')
open(p, "w").write(s); print("p1231 ok")
