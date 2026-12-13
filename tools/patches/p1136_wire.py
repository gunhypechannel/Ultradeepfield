"""v1136 nothing off the map in the Finder (owner, with a screenshot of the Spire of Mercy: "This unit is blank, not on map. Why is it in
finder"). The Finder's lists, its box counts and its Nearest strip used only the fog test, and the fog test waves through every
event target that is always charted (the titans and their spires, the Punishment's targets, the Aether gates...), so a spire that was down,
a titan still asleep, or an event target between appearances stayed listed although the map (rightly) hid it. Now the Finder asks the same
question the map asks. Opening a titan or spire that isn't there (from the titan's page, a favourite or an old link) says why and offers no Raid,
instead of letting a fleet fly out to an empty spot.
GAME_V 1136."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1136;", s); assert k == 1
# the Finder: the same test as the map
rep('const list = pool.filter(x => !isFogged(x, T) && (!band', 'const list = pool.filter(x => !offMap(x, T) && (!band')
rep('L = f(T).filter(x => !isFogged(x, T)).map(x => { const b = pos(x, T);', 'L = f(T).filter(x => !offMap(x, T)).map(x => { const b = pos(x, T);')
rep('function finderTiles(T, h) { const ready = x => !isFogged(x, T);', 'function finderTiles(T, h) { const ready = x => !offMap(x, T);')
# the target page: why it isn't there, and no Raid
rep('sel = selected(), down = pirDown(x), force = xForce(x)', 'sel = selected(), down = pirDown(x), gone = !!(PN_M[x.mon] && x.pnk && pnHid(x, T)), force = xForce(x)')
rep('const scan = `<h2 class="sec">${x.mon ? "The beast" : x.boss ? "Collective forces" : "Crews"}</h2>${down > T ?',
    'const scan = `<h2 class="sec">${x.mon ? "The beast" : x.boss ? "Collective forces" : "Crews"}</h2>${gone ? `<p class="note goneN">${goneTxt(x, T)}</p>` : down > T ?')
rep('  if (down > T) body = "";\n  else if (!canPlay())', '  if (down > T || gone) body = "";\n  else if (!canPlay())')
rep('<button data-act="jump" data-to="strike" ${down > T ? "disabled" : ""}>${AI.atk}<span>Raid</span></button>', '<button data-act="jump" data-to="strike" ${down > T || gone ? "disabled" : ""}>${AI.atk}<span>Raid</span></button>')
rep('  return head + grid + info + debXCard(x) + scan + body;', '  return head + (gone ? `<div class="gonebar">${goneTxt(x, T)}</div>` : "") + grid + info + debXCard(x) + scan + body;')
JS = r'''
/* ---------- v1136 the Finder lists only what the map shows ---------- */
function mapHid(it, T) { try { T = T || now(); return !!((it.mon === "gwhale" && !nightNow()) || (it.mon === "mimic" || MIM_BOSS[it.id]) && mimHid(it, T) || CRC_M[it.mon] && crcHid(it, T) || HC_M[it.mon] && hcHid(it, T) || PN_M[it.mon] && pnHid(it, T) || AN_M[it.mon] && anHid(it, T) || CNT_M[it.mon] && cntHid(it, T) || !!it.aetR || it.aetSg != null && aetSgHid(it, T)); } catch (e) { return false; } }
const offMap = (x, T) => isFogged(x, T) || mapHid(x, T);
function goneTxt(x, T) { try { if (PN_M[x.mon] && x.pnk) { const s = pnState(T).t[x.pnk], D = s.D, C = s.F.comp;
      if (!s.aw) return `Not on the map: ${esc(D.n)} hasn't awakened yet.`;
      if (s.dead) return `Not on the map: ${esc(D.n)} has fallen.${s.rest > T ? ` It returns in <b data-end="${s.rest}">${ftime(s.rest - T)}</b>.` : ""}`;
      if (x.pnc) { if (!C || x.cj >= C.c) return `Not on the map: ${esc(D.n)}'s current form has no part here.`; const c = s.cs[x.cj] || {};
        if (c.down) { const at = c.dead && D.rg ? c.dead + D.rg : 0; return `Not on the map: this ${esc(C.n.toLowerCase())} is down.${at > T ? ` It regrows in <b data-end="${at}">${ftime(at - T)}</b>.` : " It doesn't regrow in this cycle."}`; } } }
    if (x.mon === "gwhale") return "Not on the map: the Ghost Whale only surfaces at night."; } catch (e) {}
  return "Not on the map right now. It comes back by itself; the Finder lists it again when it does."; }
document.head.insertAdjacentHTML("beforeend", `<style>.gonebar{margin:4px 0 10px;padding:10px 12px;border-radius:12px;border:1px dashed rgba(255,190,120,.55);background:rgba(255,160,80,.08);color:#ffd9b0;font-size:14px;line-height:1.4}.gonebar b{color:#fff}</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1136 ok")
