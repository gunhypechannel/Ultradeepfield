"""v1295 Your planets: the Send all home / Supply colonies bar removed (owner: "We can remove this no real need for it"); Skin moves to a
small chip in the header; the world rows' Transfer / Deploy buttons are narrower so every resource figure shows on a phone."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1295;", s); assert k == 1
rep('''return `<div class="tqbar"><button class="tqbig" data-act="trHomeOpen" ${cols.length ? "" : "disabled"}><b>➜ Send all home</b><small>${cols.length} colon${cols.length === 1 ? "y" : "ies"} ➜ ${esc((homePlanet() || { name: S.homeName }).name)}</small></button><button class="tqbig sup" data-act="trSupOpen" ${cols.length ? "" : "disabled"}><b>📦 Supply colonies</b><small>even split or top up</small></button><button class="tqbig sk" data-act="skin" data-id="${cur === "home" ? (homePlanet() || {}).id || "" : cur}" aria-label="Skin this planet"><b>◆</b><small>Skin</small></button></div>
  <div class="tqrc">''', '''return `<div class="tqrc">''')
rep('''Your empire · ${mine.length} / ${worldCap()} worlds</div><h2>Your planets</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
    if (sheet.trv === "home" && sheet.trh)''', '''Your empire · ${mine.length} / ${worldCap()} worlds</div><h2>Your planets</h2></div>${!sheet.trv ? `<button class="tqsk" data-act="skin" data-id="${(sub.base || "home") === "home" ? (homePlanet() || {}).id || "" : sub.base}" aria-label="Skin this planet" title="Skin this planet"><b>◆</b><small>Skin</small></button>` : ""}<button class="x" data-act="close" aria-label="Close">✕</button></div>`; /* v1295 */
    if (sheet.trv === "home" && sheet.trh)''')
rep('.tqw .tqb.xf{', '''.tqsk{margin-left:auto;margin-right:8px;align-self:center;display:flex;flex-direction:column;align-items:center;line-height:1.05;padding:4px 8px;border-radius:10px;border:1px solid rgba(201,166,255,.45);background:rgba(20,14,34,.85);color:#d9c2ff;font:600 12px var(--f-display,system-ui);white-space:nowrap}.tqsk b{color:#c9a6ff;font-size:15px}.tqsk small{font-size:9px;opacity:.8}
.tqw{grid-template-columns:44px minmax(0,1fr) auto auto;column-gap:5px}.tqw .tqb.xf,.tqw .tqb.dp{padding:7px 8px;font-size:11px}
@media (max-width:430px){.tqw .tqb.xf,.tqw .tqb.dp{padding:6px 6px;font-size:10.5px;letter-spacing:0}.tqmid .tqres{gap:4px;font-size:10px;letter-spacing:-.01em}.tqmid .tqres i{width:11px;height:11px}.tqmid>b{font-size:12.5px}}
.tqw .tqb.xf{''')
open(p, "w").write(s); print("p1295 ok")
