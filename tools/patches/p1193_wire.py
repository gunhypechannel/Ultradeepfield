"""v1193 THE COMPANIONS, REMASTERED AND EXPANDED (owner: "can we remaster and expand on the companions" ... "build it aLL").
Inserts tools/patches/p1193_cp.js (see its header): 24 new companions with lore, battle escorts drawn as the companion itself with its
own behaviour, Ascended and Exalted forms, Chamber moods, the Companion card. GAME_V 1193."""
import sys, re, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1194;", s); assert k == 1
# the old glowing-orb escort becomes the companion itself
s, k = re.subn(r'F\.es && o\.cp\) \{ const cc = o\.cp\.c \|\| "#c9a6ff", ex = cx - face \* L \* \.58.*?ctx\.ellipse\(ex, ey - r \* 1\.1, r \* \.9, r \* \.25, 0, 0, 7\); ctx\.stroke\(\); \} \}',
    'F.es && o.cp) { try { cpEscDraw(ctx, o); } catch (e) {} }', s, count=1, flags=re.S); assert k == 1
rep('if (F.es && o.cp && o.bond >= 5) {', 'if (false) {')
rep('res: X.res, bt: 1, en: T < 2.6 ? T / 2.6 : null, stk: X.stk }); };', 'res: X.res, bt: 1, en: T < 2.6 ? T / 2.6 : null, stk: X.stk, fam: X.fam, mim: X.mim }); };')
rep('F, cp: X.cp, bond: X.bond, res: X.res }); requestAnimationFrame(draw', 'F, cp: X.cp, bond: X.bond, res: X.res, fam: X.fam, mim: X.mim }); requestAnimationFrame(draw')
rep('cmStage({ ...L, ally: me ? S.ally : P && P.ally }, { mini: 1, calm: 1 })', 'cmStage({ ...L, ally: me ? S.ally : P && P.ally, cpUid: uid }, { mini: 1, calm: 1 })')
rep("lkemo: () => lkEmoHTML(),", "lkemo: () => lkEmoHTML(), cpcard: () => cpCardHTML(),")
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1193_cp.js"), encoding="utf-8").read()
rep('\nsetTimeout(() => boot((window.claude && window.claude.hot', '\n' + JS + '\nsetTimeout(() => boot((window.claude && window.claude.hot')
CSS = ('.cmcp .cpf5{position:absolute;left:-14%;right:-14%;top:38%;height:26%;border-radius:50%;border:1px dashed var(--cc);opacity:.7;pointer-events:none}'
  '.cmcp .cpf10{position:absolute;left:28%;right:28%;top:-12%;height:11%;border-radius:50%;border:1.5px solid #ffe08a;box-shadow:0 0 8px #ffd36a;pointer-events:none}'
  '.cmcp .cpfam{position:absolute;left:18%;top:14%;width:64%;height:64%;object-fit:cover;border-radius:50%;border:1.5px solid var(--fc,#7dffb8);box-shadow:0 0 10px var(--fc,#7dffb8)}.cmcp .cpfam.sh{animation:cpsh 12s linear infinite}@keyframes cpsh{to{filter:hue-rotate(360deg)}}'
  '.cmcp .cpmimc{position:absolute;inset:0;opacity:0;animation:cpmim 18s ease-in-out infinite}.cmcp.mimic>svg{animation:cpmim 18s ease-in-out infinite reverse}@keyframes cpmim{0%,40%{opacity:0}50%,90%{opacity:1}100%{opacity:0}}.cmcp .cpmimc .cmcp{position:absolute;inset:0}'
  '.cmcp.mood-sad>svg,.cmcp.mood-sad>i,.cmcp.mood-sad>div{transform:translateY(3px);filter:brightness(.78) saturate(.8);transition:transform 2s}.cmcp.mood-sleep>svg,.cmcp.mood-sleep>i,.cmcp.mood-sleep>div{filter:brightness(.6) saturate(.7)}'
  '.cmcp .cpmood{position:absolute;right:-18%;top:-16%;font-size:11px;font-weight:800;text-decoration:none;color:#fff;pointer-events:none}.cmcp .cpmood.sleep::after{content:"z";animation:cpz 5s ease-in-out infinite;display:inline-block;color:#bcd4ff}'
  '.cmcp .cpmood.happy::after{content:"✦";color:#ffe08a;animation:cpz 6s ease-in-out infinite;display:inline-block}@keyframes cpz{0%{opacity:0;transform:translate(0,4px)}40%{opacity:1}100%{opacity:0;transform:translate(6px,-10px)}}'
  '.cpcbig{position:relative;width:150px;height:150px;margin:6px auto 10px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--rc) 22%,transparent),transparent 70%)}.cpcz{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;transform:scale(2.3)}.cpcz>.cmcp{position:relative!important;inset:auto!important;left:auto!important;top:auto!important;width:100%!important;height:100%!important}'
  '.cpcst{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0}.cpcst span{display:grid;justify-items:center;padding:8px;border-radius:12px;background:#120d22;border:1px solid rgba(201,166,255,.2)}.cpcst b{font:700 1.1rem Georgia,serif;color:#fff}.cpcst small{font-size:.66rem;color:#a99ec4}.cpcbtn{margin-top:8px}')
rep('.lkfxc{display:grid;gap:8px}', CSS + '.lkfxc{display:grid;gap:8px}')
open(p, "w", encoding="utf-8").write(s)
