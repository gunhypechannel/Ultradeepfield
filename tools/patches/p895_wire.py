# v895: the Lantern pages remastered (portraits, a light ring, panels in each Lantern's colour, faces in the Finder); the Advisor's Lantern lines.
import sys, os, re
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 894;", "const GAME_V = 895;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
# the old page goes; the new one is defined with the rest
a = s.index("function shBinSun() {"); b = s.index("function binGo(i)"); s = s[:a] + s[b:]
rep('<button class="tgt" data-act="binSun" data-i="${i}"><span style="flex:1;min-width:0;text-align:left"><span class="nm">', '<button class="tgt gsft" data-act="binSun" data-i="${i}" style="--hc:${BIN_COL[i]}"><img src="art/ln/t${i}.webp" alt="" loading="lazy"><span style="flex:1;min-width:0;text-align:left"><span class="nm">')
# the Advisor at the watch and the Rekindling
rep('toast(`${cnt} ships are on watch at ${BIN_DEF[i].n} for 12 hours.`, "win");', 'toast(`${cnt} ships are on watch at ${BIN_DEF[i].n} for 12 hours.`, "win"); lnSay("watch", "w" + Math.floor(T / 864e5));')
rep('dirty(); note(msg, "win"); } catch (e) {} }', 'dirty(); note(msg, "win"); lnSay("home", "h" + day); } catch (e) {} }')
rep('toast(`${BIN_DEF[i].n} burns brighter. Your name is in its light. +◆5`, "win");', 'toast(`${BIN_DEF[i].n} burns brighter. Your name is in its light. +◆5`, "win"); lnSay("rek", "r" + i + hcKey());')
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p895_ln.js") + '/* the blueprint, recovered from the Sovereign\'s wreck */')
rep(".binst{", """.lnh img{object-position:50% 45%}.lnd{font-style:italic}
.lnst{display:flex;align-items:center;gap:14px;margin:10px 0 12px;padding:12px 14px;border-radius:16px;border:1px solid color-mix(in srgb,var(--lc) 45%,transparent);background:radial-gradient(120% 140% at 0% 50%,color-mix(in srgb,var(--lc) 16%,transparent),transparent 70%),rgba(8,10,20,.55)}
.lnring{position:relative;flex:none;width:66px;height:66px;border-radius:50%;background:conic-gradient(var(--lc) calc(var(--k) * 360deg),rgba(255,255,255,.07) 0);display:grid;place-items:center;animation:lnbr 6s ease-in-out infinite alternate}
.lnring i{position:absolute;inset:5px;border-radius:50%;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--lc) 35%,#0a0b14),#07080f 70%)}
.lnring span{position:relative;font:700 14px Oxanium,sans-serif;color:var(--lc)}
@keyframes lnbr{from{box-shadow:0 0 10px color-mix(in srgb,var(--lc) 35%,transparent)}to{box-shadow:0 0 26px color-mix(in srgb,var(--lc) 70%,transparent)}}
.lnst.dark .lnring{animation:none;filter:grayscale(1) brightness(.6)}.lnst.dim .lnring{animation-duration:2.6s}.lnst.rek{border-color:#ffe2a8}
.lnstt{min-width:0;display:flex;flex-direction:column;gap:2px}.lnstt small{text-transform:uppercase;letter-spacing:.12em;font-size:10px;opacity:.65}.lnstt b{color:var(--lc);font-size:15px}.lnstt span{font-size:12px;opacity:.75}
.lnps .gsw{border-color:color-mix(in srgb,var(--lc) 35%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--lc) 10%,transparent),rgba(8,10,20,.5) 60%)}.lnps .gsw b{color:var(--lc)}
.lnq{margin:14px 2px 4px;padding:10px 14px;border-left:2px solid var(--lc);font-style:italic;font-size:12.5px;line-height:1.5;opacity:.82;background:linear-gradient(90deg,color-mix(in srgb,var(--lc) 10%,transparent),transparent)}
.binst{""")
open(f, "w", encoding="utf-8").write(s); print("ok v895")
