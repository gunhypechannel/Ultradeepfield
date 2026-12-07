"""v1049: the Forge's set chips show what they do (owner: "i dont get it, these dont do anything"). Picking a set used to change only a
small caption, while the piece, its stats and its picture stay the same (a set changes which bonus the piece builds toward, not the
piece). Now right under the chips sits the set's own panel: its emblem and name, how many of its pieces you wear and how many you will
after this forge, and its 2, 4 and 6 piece bonuses lit as they turn on, with the ones this piece switches on marked. It pulses when
you change set, and the chips have a one-line heading saying what they choose."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1049;", s); assert k == 1
rep("""  const sets = `<div class="fgsets">${Object.entries(FS_SETS)""",
    """  const sets = `<p class="fgseth">Set · which set bonus this piece counts toward</p><div class="fgsets">${Object.entries(FS_SETS)""")
rep("""return slots + hero + tiers + sets + fgSetProg(set) + `<div class="fgcost">""", """return slots + hero + tiers + sets + fgSetCard(set, f.inv.find(x => x.id === f.eq[s])) + `<div class="fgcost">""")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, r"""/* v1049 the set panel inside the forge card: worn now, worn after this forge, and each bonus lit as it turns on */
function fgSetCard(set, cur) { const S0 = FS_SETS[set]; if (!S0) return ""; const c = fsSetCounts(fsEquipped(fsOf()))[set] || 0, n = Math.min(6, c + (cur && cur.set === set ? 0 : 1)), pop = G.fgSetLast && G.fgSetLast !== set; G.fgSetLast = set;
  return `<div class="fgsc2${pop ? " pop" : ""}"><div class="fgsch"><i class="fsseti fsset-${set}"></i><b>${esc(S0[0])} set</b><small>${c}/6 worn${n > c ? ` → <em>${n}/6</em> after this forge` : ""}</small></div>
    <div class="fgscb">${S0[1].map(([k, o]) => `<span class="${c >= k ? "on" : n >= k ? "nx" : ""}"><b>${k} pieces</b>${Object.entries(o).map(([a2, v]) => `${FS_STAT[a2]} ${fsPct(a2, v)}`).join(", ")}${c >= k ? " ✓" : n >= k ? " · this piece" : ""}</span>`).join("")}</div></div>`; }
""" + a)
css = """.fgseth{margin:8px 2px 0;font-size:11.5px;color:var(--muted);letter-spacing:.04em;flex-shrink:0}
.fgsc2{flex-shrink:0;margin:2px 0 8px;padding:9px 10px;border-radius:12px;border:1px solid rgba(255,207,90,.28);background:rgba(255,207,90,.06);text-align:left}
.fgsc2.pop{animation:fgscpop .7s ease-out}@keyframes fgscpop{0%{box-shadow:0 0 0 0 rgba(255,207,90,.55);background:rgba(255,207,90,.22)}100%{box-shadow:0 0 0 12px rgba(255,207,90,0);background:rgba(255,207,90,.06)}}
.fgsch{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.fgsch .fsseti{width:30px;height:30px}.fgsch b{color:#ffe9b0;font-size:14px}.fgsch small{color:var(--muted);font-size:12px}.fgsch em{color:#ffcf5a;font-style:normal;font-weight:700}
.fgscb{display:grid;gap:4px;margin-top:7px}.fgscb span{font-size:12px;color:#8c9aaa;padding:4px 8px;border-radius:8px;background:rgba(10,24,40,.55);border:1px solid rgba(122,196,255,.1)}
.fgscb span b{display:inline-block;min-width:66px;color:#aab6c4;font-weight:600}.fgscb span.on{color:#c8ffd6;border-color:rgba(93,255,138,.35)}.fgscb span.on b{color:#5dff8a}.fgscb span.nx{color:#ffe9b0;border-color:rgba(255,207,90,.4)}.fgscb span.nx b{color:#ffcf5a}
"""
rep(".fgsets{display:flex;gap:6px;", css + ".fgsets{display:flex;gap:6px;")
# the Lab's new Chronicle films sit inside the Ten Seals, after its chapter films, not above the Opening (owner: "i said i wanted the battle
# lab organized, why are there so many videos before the intro video?")
rep("""    const i = html.indexOf('<h2 class="sec"'); return i < 0 ? html + blk : html.slice(0, i) + blk + html.slice(i); }; } catch (e) { console.warn("p1031 lab", e); } }, 0);""",
    """    const c0 = html.search(/<h2[^>]*>The Ten Seals · chapter films/), n0 = c0 < 0 ? -1 : html.indexOf('<h2 class="sec"', c0 + 10), i = n0 >= 0 ? n0 : html.indexOf('<h2 class="sec"', html.indexOf('<h2 class="sec"') + 10); /* v1049 inside the Ten Seals, after its chapter films */
    return i < 0 ? html + blk : html.slice(0, i) + blk + html.slice(i); }; } catch (e) { console.warn("p1031 lab", e); } }, 0);""")
open(p, "w", encoding="utf-8").write(s); print("ok")
