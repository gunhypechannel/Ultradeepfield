"""v917: the Commander Chamber's evolving sets, arrivals and alliance standard (p917_cmd.js, content p917_cfg.json merged into CM_CFG)."""
import sys, os, json
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 916;", "const GAME_V = 917;")
cfg = json.loads(R("p917_cfg.json")); cfg.pop("_", None)
END = 'const el = document.createElement("style"); el.id = "cmcss"; el.textContent = css; document.head.appendChild(el); }'
rep(END, END + "\nObject.assign(CM_CFG, " + json.dumps(cfg, ensure_ascii=False, separators=(",", ":")) + ");\n" + R("p917_cmd.js").rstrip("\n") + """
Object.assign(ACT, { cmPlay: () => { if (sheet && sheet.type === "chamber") { G.cmFig = ""; renderSheet(); } }, cmTry: (o => d => { if (d && d.k === "en") G.cmFig = ""; o(d); })(ACT.cmTry) });
setTimeout(cmTrack, 8e3);""")
# every slot of a look, in the order a save applies them (the commander before the outfit)
rep('for (const k of ["c", "o", "p", "au", "cp", "bg"])', "for (const k of CM_K)")
rep('["c", "o", "p", "au", "cp", "bg"].filter', "CM_K.filter")
rep('for (const k of ["c", "p", "o", "au", "cp", "bg"])', "for (const k of CM_K)", 2)
rep('if (kind === "p") return true;', 'if (kind === "p") return true; if (kind === "ev") { const P = cmEvParse(id); return !!P && cmEvoAt(P.e.id).st >= P.st; } if (kind === "en") { const it = CM_EN.find(x => x.id === id); return !!it && cmEnOk(it); } if (kind === "al") return !!(S && S.ally);')
rep('const cmItem = (kind, id) => kind === "o"', 'const cmItem = (kind, id) => kind === "ev" ? (P => P && { id, n: P.e.n + " · " + P.e.st[P.st - 1], r: ["rare", "epic", "legendary", "mythic", "transcendent"][P.st - 1] })(cmEvParse(id)) : kind === "en" ? CM_EN.find(x => x.id === id) : kind === "al" ? { id, n: "Alliance standard", r: "rare" } : kind === "o"')
rep('bg: e.bg || "deck" }; };', 'bg: e.bg || "deck", ev: e.ev || "", en: e.en || "", al: e.al ? 1 : 0 }; };')
rep('bg: CM_BG.some(a => a.id === v.bg) ? v.bg : "deck" }; }', 'bg: CM_BG.some(a => a.id === v.bg) ? v.bg : "deck", ev: cmEvParse(v.ev) ? v.ev : "", en: CM_EN.some(a => a.id === v.en) ? v.en : "", al: v.al ? "std" : "" }; }')
rep('bg: e.bg || "deck", banner: C.eq.banner || null,', 'bg: e.bg || "deck", ev: e.ev || "", en: e.en || "", al: e.al || "", banner: C.eq.banner || null,')
# the stage: the evolving set over the commander, the arrival, the alliance's standard
rep('const studio = L.o && CM_OBY[L.o] && !CM_OBY[L.o].art;', 'const studio = L.o && CM_OBY[L.o] && !CM_OBY[L.o].art, EV = cmEvoHTML(L, fig), aid = L.ally !== undefined ? L.ally : (S && S.ally), ALI = L.al && aid ? cmAlHTML(aid) : "";')
rep('${opt.mat ? " mat" : ""}', '${opt.mat ? " mat en-" + (L.en || "quantum") : ""}')
rep('<div class="cmarch"></div>', '<div class="cmarch"></div>${ALI}')
rep('<div class="cmplat"><i></i><b></b></div>', '<div class="cmplat"><i></i><b></b></div>${EV.under}${opt.mat ? `<i class="cmenfx"></i>` : ""}')
rep('<img class="cmfig" src="${fig}" alt="${esc(cmCmdName(L.c))}" decoding="async">', '<span class="cmfb${EV.cls}" style="${EV.st}"><img class="cmfig" src="${fig}" alt="${esc(cmCmdName(L.c))}" decoding="async">${EV.html}</span>')
TT = '${(() => { const P = cmEvParse(L.ev); return P && P.st >= 5 ? ` <span class="cmttl" style="color:${P.e.c1}">${esc(P.e.title)}</span>` : ""; })()}'
rep('const info = `<div class="cminfo" style="--rc:${rr[1]}"><div style="min-width:0"><b>${esc(title)}</b><small>${sub}</small></div></div>`;', 'const info = `<div class="cminfo" style="--rc:${rr[1]}"><div style="min-width:0"><b>${esc(title)}' + TT + '</b><small>${sub}</small></div></div>`;')
rep('<div class="cmshowt"><b>${esc(O ? O.n : cmCmdName(L.c))}</b>', '<div class="cmshowt"><b>${esc(O ? O.n : cmCmdName(L.c))}' + TT + '</b>')
rep('return `<div class="cmshow">${cmStage(L, { mini: 1, calm: 1 })}', 'return `<div class="cmshow">${cmStage({ ...L, ally: me ? S.ally : P && P.ally }, { mini: 1, calm: 1 })}')
rep('<button data-act="cmCalm"', '<button data-act="cmPlay" aria-label="Play the arrival again">▶</button><button data-act="cmCalm"')
rep('["bg", "Chambers", "◐"], ', '["bg", "Chambers", "◐"], ["ev", "Evolving", "⬢"], ["en", "Arrivals", "✧"], ')
rep('if (tab === "col") return', 'if (tab === "ev") return cmEvoTab(L, M); if (tab === "en") return cmEnTab(L, M);\n  if (tab === "col") return')
rep('const none = tab === "bg" ? "" : ', 'const none = tab === "bg" ? cmCard("al", "", L, M, { n: "No standard", img: `<i class="cmsw none">∅</i>`, sub: "Yours", r: "common" }) + cmCard("al", "std", L, M, { n: "Alliance standard", img: S.ally ? `<i class="cmsw bgw"><img src="art/crest/c${crestNo(S.ally)}.webp" alt="" loading="lazy" style="width:70%;left:15%;top:15%;opacity:1"></i>` : `<i class="cmsw none">⚑</i>`, sub: S.ally ? "Your alliance\'s crest" : "Join an alliance", r: "rare" }) : ')
open(p, "w", encoding="utf-8").write(s); print("ok")
