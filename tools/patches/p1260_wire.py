"""v1260 THE CUBE QUEEN ON THE MAP: the twelfth Titan, awake after the first Eclipse (q5_map.js + the static entry below). Hidden from every
player list until she wakes (the Pantheon grid), and kept out of the Forge and the Companions (no new sellable or Titan-pet items)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1260;", s); assert k == 1
CQ = r'''/* v1260 the Cube Queen: the twelfth Titan, after the first Eclipse (her fight was drafted in q2_fight.js; this is that entry, placed) */
function pnCqOn(T) { try { if (S && S.pnPrev && S.pnPrev.on && S.pnPrev.cq && typeof ownerFree === "function" && ownerFree()) return true; return typeof eclDone === "function" && eclDone(T || now()) >= 1; } catch (e) { return false; } }
PN_DEF.push({ k: "cq", n: "The Cube Queen", t: "The Betrayer of the Advisor", cls: "Doomsday Goddess", ang: 2.95, rf: .22, y: 22, ch: "The Betrayal", zone: "The Cube", hp: 60, tr: .5, rg: 0, key: "Queen's Lattice Key",
  mat: ["Lattice Shard", "✦", "#ffc864"], col: "#ffc864", rgb: "255,200,100", el: "spirit",
  lore: "The second echo the Architects made: the one set to count. At the last Eclipse she took the Advisor's place, and she has been counting ever since.",
  forms: [{ m: "pn_cq", n: "The Cube Queen, the Betrayer", art: "cq", d: "A colossal empress of Cube stone with the Advisor's face, crowned in turning cubes. Five anchors hold her lattice to the galaxy.", col: "#ffc864", rgb: "255,200,100",
      st: { atk: 9000, sh: 30000, hull: 900000, val: 1600000 }, esc: { pnward: 12 },
      comp: { m: "pnc_cq", n: "Lattice Anchor", nm: ["Anchor of the First Name", "Anchor of the Second Name", "Anchor of the Third Name", "Anchor of the Fourth Name", "Anchor of the Fifth Name"], c: 5, hp: 3, role: "conductor", k: .12, ch: 8 * PN_H,
        d: "One of the five anchors that tie her lattice to the galaxy. Win here and you break it for 8 hours: every broken anchor loosens her hold, and with three broken the Keeper's Light opens her." },
      tel: [{ n: "The Count", P: 5 * PN_H, D: 40 * 6e4, o: 0, eff: { atk: 1.45 }, d: "She counts the dead aloud, and every name she counts hits harder." },
        { n: "The Keeper's Light", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.charged >= 3, d: "Three anchors broken: the real Advisor breaks through inside her, and the Queen is open." }],
      mech: ["The Count", "Lattice Lightning", "Crown of Cubes", "Stair of Ruin", "Doomsday Halo", "The Keeper's Light"] },
    { m: "pn_cqf", n: "The Cube Queen Unbound", art: "cq", d: "Her crown has broken open and her halo burns red-gold. Every anchor not broken now feeds the Last Count.", col: "#ff9a4a", rgb: "255,154,74",
      st: { atk: 10500, sh: 26000, hull: 850000, val: 1600000 }, esc: { pnward: 10, pnspire: 6 },
      comp: { m: "pnc_cq", n: "Lattice Anchor", nm: ["Anchor of the First Name", "Anchor of the Second Name", "Anchor of the Third Name", "Anchor of the Fourth Name", "Anchor of the Fifth Name"], c: 5, hp: 4, role: "conductor", k: .12, ch: 6 * PN_H, crimson: 1,
        d: "She has taken the anchors back: each one not broken drives the Last Count. Break four to open the Keeper's Last Light." },
      tel: [{ n: "The Last Count", P: 6 * PN_H, D: 45 * 6e4, o: 0, eff: { atk: 1.35, yatk: .85 }, d: "She counts down the galaxy itself. Your ships feel every number." },
        { n: "The Keeper's Last Light", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.charged >= 4, d: "Four anchors broken: the real Advisor breaks through inside her, and the Queen is open." }],
      mech: ["The Last Count", "Lattice Storm", "Crown Unbound", "Cube Collapse", "Eclipse Halo", "The Keeper's Last Light"] }] });
'''
rep("const PN_XSEA = ", CQ + "const PN_XSEA = ")
rep("function pnAct(D, T, E) { if (E < 0) return false;", "function pnAct(D, T, E) { if (D.k === \"cq\") return pnCqOn(T); if (E < 0) return false;")
rep("const aw = on && pnAct(D, T, E)", "const aw = (on || D.k === \"cq\") && pnAct(D, T, E)")
rep('<h3>The eleven</h3><div class="pngrid">${PN_DEF.map(D =>', '<h3>The eleven</h3><div class="pngrid">${PN_DEF.filter(D => D.k !== "cq" || pnCqOn()).map(D =>')
rep('PN_DEF.map(D => ["px_" + D.k', 'PN_DEF.filter(D => D.k !== "cq").map(D => ["px_" + D.k')
rep('PN_DEF.map(D => ["av_" + D.k', 'PN_DEF.filter(D => D.k !== "cq").map(D => ["av_" + D.k')
rep('const CP_TIT = PN_DEF.map(', 'const CP_TIT = PN_DEF.filter(D => D.k !== "cq").map(')
rep('function pnFight(x, f) {', open(D + "/q5_map.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1260 ok")
