"""v1172 PAGES CLEANED UP (owner, on a commander's profile: "Can we clean this up, this all needs to be optimized").
* Every page (sheet) is now solid: the map's labels no longer show through behind the text.
* Nothing on a page gets squashed any more: on long pages, buttons with clipped corners were being shrunk to slivers (the Block and
  Report buttons on a profile, and the same thing elsewhere). Rows now keep their height and the page scrolls.
* A commander's profile is reordered: Bio, then their Record (wins, losses, rank, score, worlds, alliance), then their Sanctuary and
  other showcases. Alliance honours sit on their own line. Block and Report are small links at the bottom; the owner's trading-freeze
  tools fold away under Moderation.
GAME_V 1172."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1172;", s); assert k == 1
# profile order: the record straight after the bio, the showcases after it
rep('${bsProfHTML(P, uid, me)}${lvxHonHTML(P)}${xsProfHTML(P, me)}<div class="pstats">', '<h2 class="sec">Record</h2><div class="pstats">')
rep('<dt>Alliance</dt><dd>${esc(allyTag(P.ally))}${gloryPills(P.ally)}</dd>` : ""}</dl>', '<dt>Alliance</dt><dd>${esc(allyTag(P.ally))}</dd>` : ""}</dl>${P.ally && G.alliances[P.ally] && gloryPills(P.ally) ? `<div class="pglory">${gloryPills(P.ally)}</div>` : ""}\n    ${bsProfHTML(P, uid, me)}${lvxHonHTML(P)}${xsProfHTML(P, me)}')
rep('bsOwner() && xcOn() ? `<div class="row2"><button class="btn ghost wide" data-act="xcFreeze" data-u="${uid}" data-d="7">Freeze trading 7 days</button><button class="btn ghost wide" data-act="xcFreeze" data-u="${uid}" data-d="0">Lift freeze</button></div>` : ""}',
    'bsOwner() && xcOn() ? `<details class="pmod"><summary>Moderation</summary><div class="row2"><button class="btn ghost wide" data-act="xcFreeze" data-u="${uid}" data-d="7">Freeze trading 7 days</button><button class="btn ghost wide" data-act="xcFreeze" data-u="${uid}" data-d="0">Lift freeze</button></div></details>` : ""}')
rep('<button class="btn ghost wide sm" data-act="${blocked ? "unblock" : "block"}" data-u="${uid}">${blocked ? "Unblock" : "Block messages from this commander"}</button><button class="btn ghost wide sm" data-act="reportU" data-u="${uid}">⚑ Report this commander</button>',
    '<div class="plinks"><button data-act="${blocked ? "unblock" : "block"}" data-u="${uid}">${blocked ? "Unblock messages" : "Block messages"}</button><span aria-hidden="true">·</span><button data-act="reportU" data-u="${uid}">⚑ Report</button></div>')
JS = r'''
/* ---------- v1172 pages cleaned up ---------- */
document.head.insertAdjacentHTML("beforeend", `<style>
.sheet>*{flex-shrink:0}
.sheet{background:linear-gradient(180deg,#10243a,#07111c 260px,#07111c)!important}
.pglory{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;margin-top:-4px}
.plinks{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:2px}.plinks button{border:0;background:none;padding:8px 6px;font:inherit;font-size:.82rem;color:#7f97a8;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.plinks span{color:#3e5566}
.pmod{border:1px solid rgba(120,160,190,.2);border-radius:10px;padding:6px 10px}.pmod summary{cursor:pointer;color:#7f97a8;font-size:.82rem;padding:4px 0}.pmod .row2{margin-top:8px}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1172 ok")
