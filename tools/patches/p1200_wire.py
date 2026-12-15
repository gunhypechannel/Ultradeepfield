"""v1200 ARCHIVE CARDS: no broken pictures, no code names (owner screenshot: The Five Gifts cards showed a broken-image icon and
"kin_0", "kin_fire" under the title). 45 records pointed at art/arch/<key>.webp files that never existed (the Five Gifts, the
Continuum and Aetherion records, the Architect Logs, three Dead Stars records) and 70 showed their key as the subtitle.
- archImg: a record whose own art/arch painting doesn't exist uses its img (a path, or a boss painting name: art/boss/<img>.webp),
  else ARCH_FB (existing paintings picked per record), else its category's picture; every archive picture also hides itself if it
  ever fails to load, leaving the card's sigil instead of the browser's broken icon.
- archName: a record with no proper subtitle shows its category ("The Architect Logs", "The Titan Chronicles"), and the Five
  Gifts show their pair ("Ifryx and Ignaroth"). GAME_V 1200."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1200;", s); assert k == 1
AD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../docs/art/arch")
have = sorted(f[:-5] for f in os.listdir(AD) if f.endswith(".webp"))
rep("function archImg(E, lv, k) {", "function archImg0(E, lv, k) {")
rep("const archName = k => ", "const archName0 = k => ")
JS = r'''
/* ---------- v1200 archive cards: real pictures and real subtitles ---------- */
const ARCH_HAVE = new Set(@@H@@);
const ARCH_FB = { h_silent: "art/hc/s_silent.webp", h_spires: "art/hc/s_spires.webp", h_choir: "art/hc/b_firstsilence.webp", q_2: "art/lore/seals.webp", q_22: "art/lore/seals.webp",
  q_23: "art/pn/aur.webp", q_25: "art/pn/qtz_f.webp", q_26: "art/pn/ifx_f.webp", kin_0: "art/lore/seals.webp" };
const ARCH_CATP = { alog: "art/lore/architects.webp", choir: "art/hc/s_silent.webp", kin: "art/lore/seals.webp", cnt: "art/rwar/ark_front.webp", aet: "art/aet/a_vesper.webp" };
function archImg(E, lv, k) { let h = archImg0(E, lv, k); const own = `src="art/arch/${k}.webp"`;
  if (h.includes(own) && !ARCH_HAVE.has(k)) { const e = E || {}, im = ARCH_FB[k] || (e.img && e.img !== "adv" ? (/[/.]/.test(e.img) ? e.img : `art/boss/${e.img}.webp`) : "") || ARCH_CATP[e.cat] || "art/lore/architects.webp";
    h = h.replace(own, `src="${im}"`).replace('<div class="arimg"', '<div class="arimg full"'); }
  return h.replace(/<img src=/g, '<img onerror="this.remove()" src='); }
const archName = k => { const E = ARCH[k] || {}, n = archName0(k); if (n !== k && E.cat !== "choir") return n; if (E.cat === "kin" && E.th) return E.th; return (ARCH_CAT.find(c => c[0] === E.cat) || [])[1] || "The Archives"; };
'''.replace("@@H@@", repr(have).replace("'", '"'))
rep("function archImg0(E, lv, k) {", JS + "function archImg0(E, lv, k) {")
open(p, "w").write(s); print("p1200 ok")
