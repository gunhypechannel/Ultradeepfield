"""v1196 PAINTED COMPANIONS (owner: "Approved all, build it"). 39 companions painted with ElevenLabs (gpt-image-2.5-sunburst,
flow 84dc7V9Nx2AeZrQq7DuU, prompts in tools/art/companions/prompts.json, generation ids in gens1.txt), keyed from black by
tools/art/companions/key.py into docs/art/cp/<id>.webp (256 px). The Sanctuary Familiar keeps its live creature portrait.
Everywhere a companion shows (Chamber, its grid, Locker, bond panel, Companion card, profiles) and in battle, the painting
replaces the drawn shape; glow, particles, moods, tap reactions and forms carry on as before. Painted forms: CP_ARTF (v1197).
GAME_V 1196."""
import sys, re, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1196;", s); assert k == 1
base = sorted(set(f[:-5] for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../docs/art/cp")) if f.endswith(".webp") and not re.search(r"_[ax]\.webp$", f)))
forms = sorted(set(f[:-5] for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../docs/art/cp")) if re.search(r"_[ax]\.webp$", f)))
JS = r'''
/* ---------- v1196 painted companions ---------- */
const CP_ART = new Set(@@B@@), CP_ARTF = new Set(@@F@@), CP_AV = "?v=1196";
const cpArtFile = (id, lv) => { if (lv >= 10 && CP_ARTF.has(id + "_x")) return id + "_x"; if (lv >= 5 && CP_ARTF.has(id + "_a")) return id + "_a"; return id; };
const cpPainted = id => CP_ART.has(id) && id !== "famil";
{ const c1 = cmCpHTML; cmCpHTML = function (id) { const h = c1.apply(this, arguments); try { const it = CM_CP.find(x => x.id === id); if (!it || !cpPainted(id) || !h) return h;
    const other = !!G.cpOther, lv = other ? (G.cpOtherBond | 0) : cpBond(id).lv, f = cpArtFile(id, lv), col = cpCol(it);
    const cls = (h.match(/\bbl(3|5|7|10)\b/) || [""])[0], mood = (h.match(/\bmood-\w+/) || [""])[0], bl = (h.match(/--bl:\d+;/) || [""])[0];
    let ex = (h.match(/<em class="cpf(?:5|10)"><\/em>|<s class="cpmood[^"]*"><\/s>/g) || []).join(""); if (CP_ARTF.has(id + "_a") && lv >= 5) ex = ex.replace(/<em class="cpf(?:5|10)"><\/em>/g, "");
    let mim = ""; if (id === "mimpup" && !other) { const own = CM_CP.filter(c => c.id !== "mimpup" && c.id !== "famil" && cpPainted(c.id) && cmOf().own["cp:" + c.id]); if (own.length) { const c = own[Math.floor(Date.now() / 600000) % own.length]; mim = `<div class="cpmimc"><div class="cmcp ${c.st} pt"><img src="art/cp/${c.id}.webp${CP_AV}" alt="" loading="lazy" decoding="async" draggable="false"></div></div>`; } }
    return `<div class="cmcp ${it.st} pt ${cls} ${mood}" style="${bl}--cc:${col}"><img src="art/cp/${f}.webp${CP_AV}" alt="" loading="lazy" decoding="async" draggable="false">${mim}${ex}</div>`; } catch (e) { return h; } }; }
{ const s1 = cpSprite; cpSprite = function (it, fam, lv) { if (!it || !cpPainted(it.id)) return s1.apply(this, arguments); const f = cpArtFile(it.id, lv | 0), key = "art|" + f; if (CP_IMG[key]) return CP_IMG[key];
    const im = new Image(); im.decoding = "async"; im.src = `art/cp/${f}.webp${CP_AV}`; return (CP_IMG[key] = { im, fam: null }); }; }
'''.replace("@@B@@", repr(base).replace("'", '"')).replace("@@F@@", repr(forms).replace("'", '"'))
rep('\nsetTimeout(() => boot((window.claude && window.claude.hot', '\n' + JS + '\nsetTimeout(() => boot((window.claude && window.claude.hot')
# battle: the painting for the companion's form, a little larger, and no drawn ring/halo once the form is painted
rep('const { cx, cy, L, face, t } = o, it = o.cp; if (!it) return; const S2 = cpSprite(it, o.fam), cc = cpCol(it), sz = L * .24,',
    'const { cx, cy, L, face, t } = o, it = o.cp; if (!it) return; const S2 = cpSprite(it, o.fam, o.bond), cc = cpCol(it), sz = L * (cpPainted(it.id) ? .3 : .24),')
rep('if (o.bond >= 5) { ctx.globalAlpha = .55; ctx.strokeStyle = cc;', 'if (o.bond >= 5 && !CP_ARTF.has(it.id + "_a")) { ctx.globalAlpha = .55; ctx.strokeStyle = cc;')
rep('if (o.bond >= 10) { ctx.globalAlpha = .7; ctx.strokeStyle = "rgba(255,224,138,.95)";', 'if (o.bond >= 10 && !CP_ARTF.has(it.id + "_x")) { ctx.globalAlpha = .7; ctx.strokeStyle = "rgba(255,224,138,.95)";')
CSS = ('.cmcp.pt{width:52px;height:52px}.cmcp.pt>img{position:absolute;left:-8%;top:-8%;width:116%;height:116%;object-fit:contain;pointer-events:none;'
  'filter:drop-shadow(0 0 5px color-mix(in srgb,var(--cc) 55%,transparent)) drop-shadow(0 2px 6px rgba(0,0,0,.45))}.cmst .cmcp.pt{width:64px;height:64px}'
  '.cmcp.mimic.pt>img{animation:cpmim 18s ease-in-out infinite reverse}.cmcp .cpmimc .cmcp.pt{position:absolute;inset:0;width:100%;height:100%}')
rep('.lkfxc{display:grid;gap:8px}', CSS + '.lkfxc{display:grid;gap:8px}')
open(p, "w", encoding="utf-8").write(s)
