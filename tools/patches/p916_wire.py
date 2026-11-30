"""v916: the Commander Chamber (the Wardrobe remastered around the eight commanders, full body). Code in p916_cmd.js, content in
p916_cfg.json (inlined as CM_CFG)."""
import sys, os, json
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 915;", "const GAME_V = 916;")
cfg = json.loads(R("p916_cfg.json")); cfg.pop("_", None)
rep("/* the blueprint, recovered from the Sovereign's wreck */", "const CM_CFG = " + json.dumps(cfg, ensure_ascii=False, separators=(",", ":")) + ";\n" + R("p916_cmd.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
rep("profile: shProfile, wardrobe: shWardrobe,", "profile: shProfile, wardrobe: shWardrobe, chamber: shChamber,")
# outfit portraits are avatars: yours, drawn everywhere, and other commanders' as they publish them
rep('const avNorm = id => AV_IDS.includes(id) || AV_XIDS.includes(id) ?', 'const avNorm = id => AV_IDS.includes(id) || AV_XIDS.includes(id) || CM_PORT.includes(id) ?')
rep('if (id === "photo" || !(AV_IDS.includes(id) || AV_XIDS.includes(id))) id = defAv(uid || G.me);', 'if (id === "photo" || !(AV_IDS.includes(id) || AV_XIDS.includes(id) || CM_PORT.includes(id))) id = defAv(uid || G.me);')
rep('av: typeof v.av === "string" && (v.av === "photo" || AV_IDS.includes(v.av) || /^[fmac][0-3]$/.test(v.av)) ? v.av : null,', 'av: typeof v.av === "string" && (v.av === "photo" || AV_IDS.includes(v.av) || CM_PORT.includes(v.av) || /^[fmac][0-3]$/.test(v.av)) ? v.av : null, cm: cmClean(v.cm),')
rep('av: S.avatar || null, planets: myPlanets().length,', 'av: S.avatar || null, cm: S.cm ? cmPub() : null, planets: myPlanets().length,')
rep("avatar: d => { if (!AV_IDS.includes(d.id) && !(AV_XIDS.includes(d.id) && (S.avOwn || {})[d.id])) return; S.avatar = d.id;", "avatar: d => { if (!AV_IDS.includes(d.id) && !(AV_XIDS.includes(d.id) && (S.avOwn || {})[d.id]) && !(CM_PORT.includes(d.id) && cmHas(\"o\", d.id.slice(2)))) return; S.avatar = d.id; if (S.cm) S.cm.pf = 0;")
rep("const cur = avOf(G.me), ids = AV_LIST.map(x => x[0]).concat(AV_XIDS.filter(k => ((S.avOwn || {})[k]))),", "const cur = avOf(G.me), ids = AV_LIST.map(x => x[0]).concat(AV_XIDS.filter(k => ((S.avOwn || {})[k]))).concat(CM_PORT.filter(k => cmHas(\"o\", k.slice(2)))),")
rep('lab = id => id === "photo" ? "Your photo" : (AV_LIST.concat(AV_X).find(x => x[0] === id) || [0, ""])[1];', 'lab = id => id === "photo" ? "Your photo" : /^o_/.test(id) && CM_OBY[id.slice(2)] ? CM_OBY[id.slice(2)].n : (AV_LIST.concat(AV_X).find(x => x[0] === id) || [0, ""])[1];')
# your commander, full body, on every profile (yours with the way into the Chamber)
rep('${me ? `<button class="btn amber wide" data-act="wardrobe">👗 Wardrobe</button>` : ""}', '${cmShowcase(uid, me)}${me ? `<button class="btn ghost wide sm" data-act="cmOld">⚑ Banners, frames, trails and more</button>` : ""}')
rep('<button class="btn ghost sm" data-act="wardrobe">👗 Wardrobe</button>', '<button class="btn ghost sm" data-act="cmOld">👗 Wardrobe</button>')
open(p, "w", encoding="utf-8").write(s); print("ok")
