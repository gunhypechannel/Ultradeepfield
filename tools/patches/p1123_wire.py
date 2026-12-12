"""v1123 THE EXCHANGE SHOWCASE (owner: "make the shop more elegant and visually entertaining ... AAA gaming ideas", then "build it all").
* Rarity frames: every card's border carries its rarity; Epic and Legendary breathe slowly, Exotic and Celestial get a slow light that
  travels round the frame.
* The showcase: tap any piece's picture (market, listings, vault, earnings...) and it stands on a lit pedestal in its rarity colour,
  floating slowly; the card tilts with your finger or mouse and Exotic and Celestial pieces carry a moving foil shine.
* The ticker: real recent sales and the week's hot set scroll slowly under the Exchange header.
* The spotlight lot: the rarest piece in the current results gets a banner at the top of the market, with its price and time left.
* The purchase moment: buying opens the vault (two doors part), the piece settles into the hold in its rarity light and a soft shower of
  credits falls; no white flash; tap to skip.
* Flagship Look: the "Open the Set Book" button no longer runs into the section heading.
GAME_V 1123."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1123;", s); assert k == 1

# the card: its picture carries the piece for the showcase
rep('return `<div class="xcard r${t}" style="--rc:${T[1]}"><span class="xci">',
    'return `<div class="xcard r${t}" style="--rc:${T[1]}"><span class="xci"${gear ? ` data-show="${xcShowEnc(item, t)}" role="button" aria-label="Show ${esc(item.name || "this piece")}"` : ""}>')
# ticker under the header
rep('<div class="xchd2"><button class="btn ghost sm" data-act="bsBook">✦ Set Book</button>${invBadge()}</div>`;',
    '<div class="xchd2"><button class="btn ghost sm" data-act="bsBook">✦ Set Book</button>${invBadge()}</div>${xcTickHTML()}`;')
# spotlight at the top of the market
rep('body = `${xcPulseHTML()}<div class="xcflt">', 'body = `${xcSpotHTML()}${xcPulseHTML()}<div class="xcflt">')
# the purchase moment
rep('toast(`Bought for ₵${fmt(r.paid)}. Delivering…`, "win");', 'toast(`Bought for ₵${fmt(r.paid)}. Delivering…`, "win"); try { const row = (XC.rows || []).find(x => x.id === id); if (row) xcVaultFx(row.item, row.rar); } catch (e) {}')
# Flagship Look heading
rep('<h2 class="sec">Flagship look</h2><button class="btn ghost sm bsbk" data-act="bsBook">Open the Set Book</button>',
    '<div class="bshdr"><h2 class="sec">Flagship look</h2><button class="btn ghost sm" data-act="bsBook">Open the Set Book</button></div>')

JS = r'''
/* ---------- v1123 the Exchange showcase ---------- */
function xcShowEnc(it, t) { try { return esc(btoa(unescape(encodeURIComponent(JSON.stringify({ n: it.name || "", s: it.s, t: t || it.t, set: it.set || "", lv: it.lv || 0, f: it.f || "", q: it.q || 0, an: it.an || 0, ax: it.ax || "" }))))); } catch (e) { return ""; } }
function xcShowDec(v) { try { return JSON.parse(decodeURIComponent(escape(atob(v)))); } catch (e) { return null; } }
function xcSetName(k) { return k && BSET[k] ? BSET[k].n : k && FS_SETS[k] ? FS_SETS[k][0] : ""; }
function xcShowOpen(o) { if (!o) return; const old = document.getElementById("xcshow"); if (old) old.remove(); const T = xcTier(o.t), foil = o.t >= 7, el = document.createElement("div"); el.id = "xcshow"; el.style.setProperty("--rc", T[1]);
  const slot = FS_SLOT[o.s] ? FS_SLOT[o.s][1] : "", setN = xcSetName(o.set);
  el.innerHTML = `<div class="xsbg"></div><div class="xscone"></div><div class="xsstage"><div class="xscard${foil ? " foil" : ""}"><span class="fsimg ${fsGearCls({ s: o.s, f: o.f })}"></span><i class="xsfoil"></i></div><div class="xsped"><i></i></div></div>
    <div class="xsinfo"><small style="color:${T[1]}">${esc(T[0])}${slot ? " · " + esc(slot) : ""}${o.lv ? " · +" + o.lv : ""}</small><b>${esc(o.n || "Flagship piece")}</b>${setN ? `<em>${esc(setN)} set</em>` : ""}<button class="btn ghost" data-xsx="1">Close</button></div>`;
  document.body.appendChild(el); const card = el.querySelector(".xscard");
  const tilt = (cx, cy) => { const r = card.getBoundingClientRect(), x = clamp((cx - (r.left + r.width / 2)) / (r.width / 2), -1, 1), y = clamp((cy - (r.top + r.height / 2)) / (r.height / 2), -1, 1); card.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg"); card.style.setProperty("--ry", (x * 12).toFixed(2) + "deg"); card.style.setProperty("--fx", (50 + x * 40).toFixed(1) + "%"); };
  el.addEventListener("pointermove", e => tilt(e.clientX, e.clientY)); el.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
  el.addEventListener("click", e => { if (e.target.closest(".xscard")) return; el.classList.add("out"); setTimeout(() => el.remove(), 400); });
  try { SFX.research && SFX.research(); } catch (e) {} }
document.addEventListener("click", e => { const x = e.target && e.target.closest && e.target.closest(".xci[data-show]"); if (!x || x.closest(".xcpick")) return; e.stopPropagation(); e.preventDefault(); xcShowOpen(xcShowDec(x.dataset.show)); }, true);
function xcTickHTML() { const P = XC.pulse, L = []; try { for (const x of (P && P.feed) || []) L.push(`<span style="--rc:${xcTier(x.rar || 5)[1]}">✦ ${esc(x.txt)}</span>`); if (P && P.top && P.top[0]) L.push(`<span style="--rc:${xcTier(P.top[0].rar)[1]}">Top sale today · ${esc(P.top[0].name)} · ₵${fmt(P.top[0].price)}</span>`); const h = bsHot && bsHot(); if (h && BSET[h]) L.push(`<span style="--rc:#ffd36a">🔥 Hot set this week · ${esc(BSET[h].n)}</span>`); } catch (e) {}
  if (!L.length) return ""; const row = L.join(""); return `<div class="xctick" aria-hidden="true"><div style="--dur:${Math.max(40, L.length * 12)}s">${row}${row}</div></div>`; }
function xcSpotHTML() { const R = (XC.rows || []).filter(r => r.item && r.item.kind === "gear" && !r.mine); if (!R.length) return ""; const r = R.slice().sort((a, b) => (b.rar - a.rar) || (b.price - a.price))[0]; if (!r || r.rar < 4) return ""; const T = xcTier(r.rar);
  return `<div class="xcspot" style="--rc:${T[1]}"><span class="xcspl">Spotlight lot</span><span class="xci xcspi" data-show="${xcShowEnc(r.item, r.rar)}" role="button" aria-label="Show ${esc(r.item.name || "")}"><span class="fsimg ${fsGearCls(r.item)}"></span></span><div class="xcspm"><b style="color:${T[1]}">${esc(r.item.name || "Gear")}</b><small>${esc(T[0])}${xcSetName(r.item.set) ? " · " + esc(xcSetName(r.item.set)) + " set" : ""} · ends in ${ftime(new Date(r.exp).getTime() - now())}</small><div><b>₵ ${fmt(r.price)}</b><button class="btn amber sm" data-act="xcConf" data-id="${r.id}">Buy</button></div></div></div>`; }
function xcVaultFx(item, rar) { if (!item || reduced) return; const old = document.getElementById("xcvfx"); if (old) old.remove(); const t = rar || item.t || 3, T = xcTier(t), gear = item.kind === "gear", el = document.createElement("div"); el.id = "xcvfx"; el.style.setProperty("--rc", T[1]);
  el.innerHTML = `<div class="xvd l"></div><div class="xvd r"></div><div class="xvring"></div><div class="xvit">${gear ? `<span class="fsimg ${fsGearCls(item)}"></span>` : `<b>${esc((FS_MATS[(item.k || "").replace(/\d$/, "")] || ["", "◇"])[1])}</b>`}</div><canvas></canvas><div class="xvtx"><small style="color:${T[1]}">${esc(T[0])}</small><b>${esc(item.name || "Your purchase")}</b><em>Delivered to your Flagship hold</em></div>`;
  document.body.appendChild(el); const cv = el.querySelector("canvas"), x = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  const C = [...Array(46)].map(() => ({ x: Math.random(), y: -Math.random() * .6, v: .00012 + Math.random() * .00018, r: 2 + Math.random() * 3, w: Math.random() * TAU })), t0 = performance.now(); let raf, done = 0;
  const step = tn => { if (done) return; const u = tn - t0; x.clearRect(0, 0, cv.width, cv.height); if (u > 900) for (const c of C) { c.y += c.v * 16; const px = (c.x + Math.sin(c.w + u * .0015) * .01) * cv.width, py = c.y * cv.height; if (py < -10 || py > cv.height + 10) continue; x.globalAlpha = .75 * Math.min(1, (u - 900) / 600); x.fillStyle = "#ffd36a"; x.beginPath(); x.ellipse(px, py, c.r * dpr, c.r * dpr * (.4 + .6 * Math.abs(Math.sin(c.w + u * .004))), 0, 0, TAU); x.fill(); }
    raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
  const end = () => { if (done) return; done = 1; cancelAnimationFrame(raf); el.classList.add("out"); setTimeout(() => el.remove(), 500); };
  el.addEventListener("click", end); setTimeout(end, 3600); try { SFX.win && SFX.win(); } catch (e) {} }
document.head.insertAdjacentHTML("beforeend", `<style>
.bshdr{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.bshdr h2.sec{flex:1;min-width:0;margin-bottom:0}
.xcard{position:relative}.xcard.r5,.xcard.r6{animation:xcbr 6s ease-in-out infinite}
@keyframes xcbr{0%,100%{box-shadow:0 0 0 rgba(0,0,0,0)}50%{box-shadow:0 0 14px color-mix(in srgb,var(--rc) 30%,transparent),inset 0 0 12px color-mix(in srgb,var(--rc) 12%,transparent)}}
.xcard.r7::before,.xcard.r8::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1.5px;background:conic-gradient(from var(--xa,0deg),transparent 0 70%,var(--rc) 82%,#fff 86%,var(--rc) 90%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:xcspin 7s linear infinite;pointer-events:none}
@property --xa{syntax:"<angle>";inherits:false;initial-value:0deg}@keyframes xcspin{to{--xa:360deg}}
.xci[data-show]{cursor:zoom-in}
.xctick{flex-shrink:0;overflow:hidden;margin:8px 0 2px;border-block:1px solid rgba(95,240,255,.18);background:linear-gradient(90deg,rgba(6,16,26,.9),rgba(14,10,30,.9));mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.xctick>div{display:inline-flex;gap:34px;white-space:nowrap;padding:6px 0;animation:xctk var(--dur,60s) linear infinite}.xctick span{font:600 12px var(--f-display,system-ui);color:color-mix(in srgb,var(--rc) 70%,#e8f4ff);letter-spacing:.03em}
@keyframes xctk{to{transform:translateX(-50%)}}
.xcspot{flex-shrink:0;position:relative;display:flex;gap:12px;align-items:center;padding:12px;margin:6px 0 10px;border-radius:16px;overflow:hidden;background:radial-gradient(90% 140% at 0% 50%,color-mix(in srgb,var(--rc) 22%,transparent),transparent 65%),linear-gradient(110deg,rgba(10,18,30,.96),rgba(22,12,40,.96));border:1px solid color-mix(in srgb,var(--rc) 55%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--rc) 18%,transparent)}
.xcspot::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 40%,color-mix(in srgb,var(--rc) 16%,transparent) 50%,transparent 60%);transform:translateX(-100%);animation:xcSheen 8s ease-in-out infinite;pointer-events:none}
.xcspot{padding-top:24px}.xcspl{position:absolute;top:7px;left:14px;font:700 9.5px system-ui;letter-spacing:.18em;text-transform:uppercase;color:var(--rc)}
.xcspi{flex:0 0 96px!important;height:72px!important;border-radius:12px!important}.xcspi .fsimg{width:100%}
.xcspm{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.xcspm>b{font-size:16px}.xcspm>div{display:flex;align-items:center;gap:10px;margin-top:4px}.xcspm>div>b{font-size:17px;color:#ffd36a}
#xcshow{position:fixed;inset:0;z-index:99990;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:max(16px,env(safe-area-inset-left,0px));animation:xsin .45s ease;cursor:pointer}#xcshow.out{opacity:0;transition:opacity .4s}
@keyframes xsin{from{opacity:0}}
#xcshow .xsbg{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 55%,color-mix(in srgb,var(--rc) 20%,#050810),#03050a 75%)}
#xcshow .xscone{position:absolute;left:50%;top:0;width:min(70vw,420px);height:62%;transform:translateX(-50%);background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 30%,transparent),transparent);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);opacity:.55;filter:blur(6px);animation:xscone 7s ease-in-out infinite}
@keyframes xscone{0%,100%{opacity:.45}50%{opacity:.65}}
#xcshow .xsstage{position:relative;display:flex;flex-direction:column;align-items:center;perspective:900px}
#xcshow .xscard{position:relative;width:min(72vw,340px);aspect-ratio:184/118;border-radius:18px;padding:14px;background:linear-gradient(150deg,rgba(14,22,36,.92),rgba(8,10,20,.92));border:1.5px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 36px color-mix(in srgb,var(--rc) 30%,transparent);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(0);transition:transform .25s ease-out;animation:xsbob 6s ease-in-out infinite;overflow:hidden;cursor:grab}
@keyframes xsbob{0%,100%{translate:0 0}50%{translate:0 -8px}}
#xcshow .xscard .fsimg{width:100%;height:100%;filter:drop-shadow(0 0 14px color-mix(in srgb,var(--rc) 55%,transparent))}
#xcshow .xsfoil{position:absolute;inset:0;opacity:0;pointer-events:none}
#xcshow .xscard.foil .xsfoil{opacity:1;mix-blend-mode:color-dodge;background:linear-gradient(115deg,transparent 30%,rgba(255,120,220,.28) 42%,rgba(120,240,255,.32) 50%,rgba(255,240,140,.28) 58%,transparent 70%);background-size:250% 100%;background-position:var(--fx,50%) 0;animation:xsfoil 9s ease-in-out infinite alternate}
@keyframes xsfoil{from{filter:hue-rotate(0deg)}to{filter:hue-rotate(60deg)}}
#xcshow .xsped{width:min(60vw,280px);height:34px;margin-top:-6px;border-radius:50%;background:radial-gradient(50% 50% at 50% 50%,color-mix(in srgb,var(--rc) 55%,transparent),transparent 70%);position:relative}
#xcshow .xsped i{position:absolute;inset:8px 18%;border-radius:50%;border:1px solid color-mix(in srgb,var(--rc) 60%,transparent);box-shadow:0 0 18px color-mix(in srgb,var(--rc) 50%,transparent)}
#xcshow .xsinfo{position:relative;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px;max-width:520px}#xcshow .xsinfo small{font:700 11px system-ui;letter-spacing:.16em;text-transform:uppercase}#xcshow .xsinfo b{font-size:clamp(18px,4.5vw,26px);color:#f2f6fa;text-wrap:balance}#xcshow .xsinfo em{font-style:normal;color:#aeb8c4}#xcshow .xsinfo .btn{margin-top:10px}
#xcvfx{position:fixed;inset:0;z-index:99991;background:rgba(2,4,8,.88);overflow:hidden;cursor:pointer;transition:opacity .5s}#xcvfx.out{opacity:0}
#xcvfx .xvd{position:absolute;top:0;bottom:0;width:50.5%;background:linear-gradient(90deg,#0c1626,#162238 60%,#0c1626);border:1px solid rgba(95,240,255,.25);box-shadow:inset 0 0 60px rgba(0,0,0,.6);animation:xvd 1.1s cubic-bezier(.6,.05,.3,1) .25s forwards}
#xcvfx .xvd.l{left:0;--d:-100%}#xcvfx .xvd.r{right:0;--d:100%}#xcvfx .xvd::after{content:"";position:absolute;top:50%;width:46px;height:46px;margin-top:-23px;border-radius:50%;border:2px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 0 14px color-mix(in srgb,var(--rc) 40%,transparent)}#xcvfx .xvd.l::after{right:-23px}#xcvfx .xvd.r::after{left:-23px}
@keyframes xvd{to{transform:translateX(var(--d))}}
#xcvfx .xvring{position:absolute;left:50%;top:44%;width:min(56vw,300px);aspect-ratio:1;transform:translate(-50%,-50%) scale(.6);border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--rc) 30%,transparent),transparent 70%);opacity:0;animation:xvring 1.6s ease .9s forwards}
@keyframes xvring{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
#xcvfx .xvit{position:absolute;left:50%;top:44%;width:min(46vw,220px);transform:translate(-50%,-160%);opacity:0;animation:xvit 1.3s cubic-bezier(.2,.7,.2,1) 1s forwards;display:block;text-align:center}#xcvfx .xvit .fsimg{width:100%;aspect-ratio:184/118;height:auto;filter:drop-shadow(0 0 16px color-mix(in srgb,var(--rc) 60%,transparent))}#xcvfx .xvit b{font-size:64px;color:var(--rc)}
@keyframes xvit{to{transform:translate(-50%,-50%);opacity:1}}
#xcvfx canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#xcvfx .xvtx{position:absolute;left:0;right:0;top:66%;text-align:center;display:flex;flex-direction:column;gap:4px;opacity:0;animation:f91f .8s ease 1.6s forwards;padding:0 16px}#xcvfx .xvtx small{font:700 11px system-ui;letter-spacing:.16em;text-transform:uppercase}#xcvfx .xvtx b{font-size:clamp(18px,4.5vw,26px);color:#f2f6fa}#xcvfx .xvtx em{font-style:normal;color:#aeb8c4}
@media (prefers-reduced-motion:reduce){.xcard.r5,.xcard.r6,.xcard.r7::before,.xcard.r8::before,.xctick>div,.xcspot::after,#xcshow .xscard,#xcshow .xscone{animation:none!important}}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1123")
