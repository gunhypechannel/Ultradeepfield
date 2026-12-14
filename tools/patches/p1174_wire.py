"""v1174 THE OMENS AND THE GAZE, VOICED AND WIDE; THE SANCTUARY IN THE MENU (owner: "omens the prologue has unvoiced lines and also needs
to be remastered for PC view like the rest", "same as The Gaze", "xeno sanctuary should be in the game menu").
* The Omens film: the Advisor now narrates every caption (the title, all twelve omens and the close), not only her own lines. The
  "Previously, in the Omens" recaps use the same narrated captions. The closing card says how many marks this server held.
* On a PC the Omens film shows twelve new 16:9 paintings (the originals extended sideways and sharpened, art/omw/*.webp) in place of
  the small upright ones over a blurred fill. Phones keep the originals.
* The chapter week reels (The Gaze and every chapter): the radio messages from Ilsa Varn and Oren Hale are now heard, not only typed.
* Any film caption that has a voice clip is now spoken.
* The game menu has a Xeno Sanctuary tile (level and creatures, or "Hatch eggs from hunts" before it is built) that opens the Sanctuary.
GAME_V 1174."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1174;", s); assert k == 1
# captions with a voice clip are spoken
rep('if (b.line) { try { document.documentElement.dataset.advMood = advMood(b.line); speak(b.line); } catch (e) {} }',
    'if (b.line) { try { document.documentElement.dataset.advMood = advMood(b.line); speak(b.line); } catch (e) {} } else if (b.txt) { try { if (VOICE.clips && VOICE.clips[voiceKey(b.txt)]) { b.line = b.txt; speak(b.txt); } } catch (e) {} } /* v1174 narrated captions */')
rep('B.push({ chip: "This server", txt: `The count ran to sixty. The galaxy held ${H.held} of its marks dark.`, t: 4200 });',
    'B.push({ chip: `This server · ${H.held} mark${H.held === 1 ? "" : "s"} held dark`, txt: "The count ran to sixty, and then it broke.", t: 4200 });')
rep('chip: j === a ? chip : `Omen ${j + 1}`, txt: `Omen ${j + 1}: ${omTitle(j)}. ${E.frag}`', 'chip: j === a ? `${chip} · Omen ${j + 1}` : `Omen ${j + 1}`, txt: `${omTitle(j)}. ${E.frag}`')
# the week reels: the radio is heard
rep('fmTx(L ? [[L[0], L[0] === "Ilsa Varn" ? "Lantern Nine · Rim relay" : "Concord fleet channel", L[1]]] : null); }, tick: (O, u) => fmTxType(u), cam:',
    'fmTx(L ? [[L[0], L[0] === "Ilsa Varn" ? "Lantern Nine · Rim relay" : "Concord fleet channel", L[1]]] : null); }, tick: (O, u) => fmTxType(u), lines: () => { const L = st[w % 2]; return L ? vo(L[1]) : []; }, cam:')
# 16:9 Omens paintings on a PC
W = {"art/arch/dev.webp": "dev", "art/arch/lev.webp": "lev", "art/arch/brd.webp": "brd", "art/arch/krk.webp": "krk", "art/carcinid/s_tide.webp": "tide", "art/arch/epx.webp": "epx",
     "art/rwar/relay.webp": "relay", "art/arch/wym.webp": "wym", "art/arch/aex.webp": "aex", "art/arch/vae.webp": "vae", "art/arch/khz.webp": "khz", "art/arch/med.webp": "med"}
add = ", ".join(f'"{a}": "art/omw/{b}.webp"' for a, b in W.items())
rep('const CN_W = { "art/aet/c_aperture.webp": "art/aet/c_aperture_w.webp", "art/aet/c_descent.webp": "art/aet/c_descent_w.webp" };',
    'const CN_W = { "art/aet/c_aperture.webp": "art/aet/c_aperture_w.webp", "art/aet/c_descent.webp": "art/aet/c_descent_w.webp", ' + add + ' }; /* v1174 the Omens on a PC */')
# the Sanctuary in the game menu
rep('<button class="ctile deptile" style="--c:#e8c25a" data-act="pydOpen">',
    '<button class="ctile xstile" style="--c:#6fffb0" data-act="xsMenu"><span class="ctic xsic">❋</span><b>Xeno Sanctuary</b><small>${xsTileTxt()}</small></button><button class="ctile deptile" style="--c:#e8c25a" data-act="pydOpen">')
JS = r'''
/* ---------- v1174 the Sanctuary tile ---------- */
function xsTileTxt() { try { const L = xsLvl(); if (!L) return "Hatch eggs from hunts"; const X = xsOf(); return `Lv.${L} · ${X.hab.length} creature${X.hab.length === 1 ? "" : "s"}${X.eggs.length ? ` · ${X.eggs.length} egg${X.eggs.length === 1 ? "" : "s"}` : ""}`; } catch (e) { return "Hatch eggs from hunts"; } }
setTimeout(() => Object.assign(ACT, { xsMenu: () => { try { closeSheet(); } catch (e) {} setTimeout(() => openSheet({ type: "detail", kind: "b", k: "sanct", qty: 1, tab: xsLvl() ? 1 : 0 }), 60); } }), 20);
document.head.insertAdjacentHTML("beforeend", `<style>.xstile .xsic{display:grid;place-items:center;font-size:1.35rem;color:#6fffb0;text-shadow:0 0 10px rgba(111,255,176,.55)}</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1174 ok")
