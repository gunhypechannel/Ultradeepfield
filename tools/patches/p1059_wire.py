"""v1059: Lost Chronicles Film 01, The Neverending Punishment, in the Archive (owner: "Put it in the game's Archive"; the full film is
"Unlisted on my YouTube, linked from the Archive" because the website is at GitHub Pages' 1 GB limit).
* The 55-second teaser plays in the game for everyone (docs/films/lc1_teaser.mp4).
* The full film follows the Cinematic Chronicle's rule: it releases when the Breaking of Eternity ends, in the edition this server
  lived (complete victory, partial victory or defeat), and opens on YouTube. The owner can watch every edition now.
* GAME_V 1059."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1059;", s); assert k == 1
LC1 = open(__file__.replace("p1059_wire.py", "p1059_yt.json")).read().strip()
i = s.index("function fmLibHTML() {"); j = s.rindex("  return L; }", 0, i)
s = s[:j] + """  { /* v1059 Lost Chronicles, Film 01 */ let o = null; try { o = anOut(); } catch (e) {} const ed = o ? (AN_END[o] || [""])[0] : "";
    L.push({ k: "lc1t", n: "Lost Chronicles · Film 01 · Teaser", sub: "The Neverending Punishment", img: "art/an/anima_sealed.webp", rt: "55 s", syn: "Anima, the Eternal Prisoner.", on: true, rel: null, out: "Lost Chronicles", lock: "" });
    L.push({ k: "lc1", n: "Lost Chronicles · Film 01 · The Neverending Punishment", sub: "The full film", img: "art/an/anima_awakened.webp", rt: "about 4½ min", syn: "Anima, from the chains to the Breaking of Eternity.", on: !!o || own, rel: null, out: o ? ed : own ? "Preview · every edition" : "", lock: "Releases when the Breaking of Eternity ends, in the edition this server lived" }); }
""" + s[j:]
rep("""ACT.fmWatch = d => { const k = String(d.k || ""); const f = fmLib().find(x => x.k === k); if (!f || !f.on) return; try { closeSheet(); } catch (e) {} if (k === "pm") filmPlay("pm");""",
    """ACT.fmWatch = d => { const k = String(d.k || ""); const f = fmLib().find(x => x.k === k); if (!f || !f.on) return; if (k === "lc1t" || k === "lc1") return lc1Watch(k, d.e); try { closeSheet(); } catch (e) {} if (k === "pm") filmPlay("pm");""")
s = s.replace("function fmLibHTML() {", """const LC1_YT = """ + LC1 + """; /* v1059 the full film's editions, unlisted on the owner's YouTube */
function lc1Watch(k, e) { if (k === "lc1t") { const w = document.createElement("div"); w.id = "fmnewv"; w.innerHTML = `<div class="fmnv-in"><video src="films/lc1_teaser.mp4?v=1059" controls autoplay playsinline preload="auto"></video><button class="btn ghost" data-act="fmNewClose">✕ Close</button></div>`; document.body.appendChild(w); try { if (AU.mus) { AU.fmG = AU.mus.gain.value; AU.mus.gain.setTargetAtTime(0, AU.ctx.currentTime, .15); } } catch (x) {} return; }
  let o = null; try { o = anOut(); } catch (x) {} const ed = o || (G.owner ? (e || "v") : null), u = ed && LC1_YT[ed]; if (!u) return toast("This film isn't available yet.", "info");
  const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
function fmLibHTML() {""", 1)
rep("""${f.on ? `<p>${esc(f.syn)}</p><em>${esc(f.out)}${f.rel ? ` · ${d(f.rel)}` : ""}</em>` : `<p class="lk">${esc(f.lock)}</p>`}</div>`).join("")}</div>`; }""",
    """${f.on ? `<p>${esc(f.syn)}</p><em>${esc(f.out)}${f.rel ? ` · ${d(f.rel)}` : ""}</em>${f.k === "lc1" && G.owner ? `<div class="lc1ed">${[["v", "Victory"], ["p", "Partial"], ["d", "Defeat"]].map(([e, n]) => `<button class="btn ghost" data-act="fmWatch" data-k="lc1" data-e="${e}">${n}</button>`).join("")}</div>` : ""}` : `<p class="lk">${esc(f.lock)}</p>`}</div>`).join("")}</div>`; }""")
s = s.replace("</style>", ".lc1ed{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.lc1ed .btn{padding:4px 10px;font-size:12px}</style>", 1)
open(p, "w", encoding="utf-8").write(s)
