"""v877: the Lost Brood. The Event Horizon Wyrm is the Leviathan's lost offspring (owner: "what if we made some connection between event
horizon wyrm being the lost offspring of the leviathan?", then "Build it all please")."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 876;", "const GAME_V = 877;")
# 1. the record: opens once you've met both on the map, whole once both have fallen
rep('"l_seals", "l_eclipse"', '"l_seals", "l_brood", "l_eclipse"')
rep("function archUnlock(k, lv, quiet) {", '''/* v877 the Lost Brood */
Object.assign(ARCH, { l_brood: { cat: "ages", t: "The Lost Brood", era: "The Age of the Wardens", civ: "The Architects", loc: "The outer wall and the door", img: "art/arch/wym.webp", th: "The canon",
  frag: "The wall's Warden gave us one of its young. We set it at the door, and the dark there kept it.",
  interp: "The Architects made the Event Horizon Wyrm from the Leviathan's own brood, to guard the door at the galaxy's heart. When they set it at the black hole, the Void reshaped it: its fire became rings of dark light, and it forgot where it came from. The Leviathan has circled the wall ever since, searching. The Wyrm rebuilds itself around the door because it is the only home it remembers.",
  adv: "It isn't hunting, Commander. It's looking for its child. And its child doesn't remember it.",
  enc: ["Commander, the Leviathan's scales and the Wyrm's rings carry the same marking. The same Architect hand made both."],
  def: ["The Leviathan's fire and the Wyrm's light share one signature, Commander.", "One came from the other. The Wyrm is its child."] } });
function broodTick() { if (!ARCH.l_brood) return false; const a = archLv("lev"), b = archLv("wym"), c = archLv("l_brood");
  if (!c && a && b) { archUnlock("l_brood", 1); return true; } if (c === 1 && a >= 2 && b >= 2) { archUnlock("l_brood", 2); return true; } return false; }
function archUnlock(k, lv, quiet) {''')
rep("    if (finArchTick(T)) return; /* v571/v572 The Ten Seals */", "    if (finArchTick(T)) return; /* v571/v572 The Ten Seals */\n    if (broodTick()) return; /* v877 */")
# 2. when the Wyrm's segments break loose, she understands what the Leviathan has been looking for
rep('"hunt": "Its segments are breaking loose and hunting on their own! They\'re spiralling out across the galaxy!",',
    '"hunt": "Its segments are breaking loose and hunting on their own! They\'re spiralling out across the galaxy!", "brood": "The Leviathan circled the wall for an age looking for this.",')
rep("if (F.si === 0 && F.e > 10 * 60e3 && !F.sim) return; const L = FIN_SAY[k] && FIN_SAY[k][st]; if (L) sbSay(L); }",
    "if (F.si === 0 && F.e > 10 * 60e3 && !F.sim) return; const L = FIN_SAY[k] && FIN_SAY[k][st]; if (L) sbSay(L); if (k === \"wym\" && st === \"hunt\") setTimeout(() => { try { sbSay(FIN_SAY.wym.brood); } catch (e) {} }, 9000); /* v877 */ }")
# 3. if the Wyrm was brought down at its last finale, the Leviathan comes back grieving: the Rim burns brighter and redder all round the wall
rep("{ const c = X.ring.C, base = fsm(e / E[1]) * .85 * fade,",
    "if (X.grief == null) { X.grief = 1; try { const ps = finLast(\"wym\", F.s0); if (ps != null && F.s0 - ps < FIN_YEAR && finOutcome(\"wym\", ps, F.s0) === \"held\") X.grief = 1.55; } catch (er) {} } /* v877 it felt the loss */\n  { const c = X.ring.C, base = fsm(e / E[1]) * .85 * fade * X.grief,")
rep("c[i * 3] = b; c[i * 3 + 1] = b * .48; c[i * 3 + 2] = b * .16; } X.ring.up(); }",
    "c[i * 3] = b; c[i * 3 + 1] = b * (X.grief > 1 ? .36 : .48); c[i * 3 + 2] = b * (X.grief > 1 ? .1 : .16); } X.ring.up(); }")
open(p, "w", encoding="utf-8").write(s); print("ok")
