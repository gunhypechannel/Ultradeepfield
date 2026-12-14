"""v1169 THE DEPTHS: CODEX, SIGNATURE BOOK, KEEPER BINDING (owner approved the expansion: "build it all").
* Warden Codex: every Warden you defeat is studied. 1 defeat: Studied (+3% attack against it), 3: Known (+6%), 10: Mastered (+10%).
  Tap a portrait in the Wardens gallery for its Codex page: the painting, its line, your defeats, the next tier and its Signature.
* Signature Book (new tablet): the eleven Wardens from floor 50 down, each with the Signatures you hold of it, by serial.
* Keeper Binding (the Forge tablet, with the Trade-Up Contract): bind a second Vaultkeeper piece of the same slot, same tier or higher,
  into another to give it a Keeper Star. Up to five stars, +3% to the piece's stats each. Done on the galaxy's server (dep_bind);
  worn, locked and Signature pieces are never used up. Stars show after the piece's name.
GAME_V 1169."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1169;", s); assert k == 1
rep('(1 + .04 * rs) * (el === "might" ? 1.15 : 1) * (bl.includes("lance")', '(1 + .04 * rs) * pydCodexK(f) * (el === "might" ? 1.15 : 1) * (bl.includes("lance")')
rep('["tu", "Trade-Up"], ["top", "Leaders"]]', '["book", "Book"], ["tu", "Forge"], ["top", "Leaders"]]')
rep("rank: pydRankHTML, tu: pydTuHTML, top: pydTopHTML })[T](d);\n  return `<div class=\"pydx\">", "rank: pydRankHTML, book: pydBookHTML, tu: pydTuHTML, top: pydTopHTML })[T](d);\n  return `<div class=\"pydx\">")
rep("(it.sg ? 1.12 : 1), o = {}", "(it.sg ? 1.12 : 1) * (1 + .03 * (+it.kst || 0)), o = {}")
JS = r'''
/* ---------- v1169 Codex, Signature Book, Keeper Binding ---------- */
const PYD_CX = [[1, "Studied", .03], [3, "Known", .06], [10, "Mastered", .10]];
function pydKills(f) { const K = (PYD.d && PYD.d.kills) || {}, w = pydWF(f); let n = 0; for (const k in K) if (pydWF(+k) === w) n += +K[k] || 0; return n; }
function pydCx(f) { const n = pydKills(f); let t = null; for (const T of PYD_CX) if (n >= T[0]) t = T; return { n, t, next: PYD_CX.find(T => n < T[0]) || null }; }
function pydCodexK(f) { if (!pydWarden(f)) return 1; const c = pydCx(f); return 1 + (c.t ? c.t[2] : 0); }
function pydAllItems() { try { return fsOf().inv.concat(xcVault().items || []); } catch (e) { return fsOf().inv; } }
function pydStars(n, max) { n = +n || 0; return `<span class="pyst" aria-label="${n} of ${max || 5} Keeper Stars">${"★".repeat(n)}<i>${"★".repeat(Math.max(0, (max || 5) - n))}</i></span>`; }
/* stars travel from the server */
{ const m1 = invMirror; invMirror = function (v) { const r = m1.apply(this, arguments); try { if (v && v.items && S) { const f = fsOf(); for (const x of v.items) { const it = f.inv.find(y => y.sid === x.id); if (it) { if (x.kst) it.kst = +x.kst; else delete it.kst; } } } } catch (e) {} return r; }; }
{ const n0 = pydItemName; pydItemName = function (it) { const n = n0.apply(this, arguments); return it && it.kst ? `${n} ${"★".repeat(+it.kst)}` : n; }; }
/* the Wardens gallery becomes the Codex */
{ const w1 = pydWarHTML; pydWarHTML = function (d) { let h = w1.apply(this, arguments); const done = Object.keys(PYD_W).filter(f => pydCx(+f).t && pydCx(+f).t[0] === 10).length;
  h = h.replace(/<div class="pywc( beat)?"><div class="pywi"([^>]*)><\/div><b class="pywf">(\d+)<\/b>/g, (m, b, rest, f) => { const c = pydCx(+f); return `<div class="pywc${b || ""}" role="button" tabindex="0" data-act="pydCx" data-f="${f}"><div class="pywi"${rest}></div><b class="pywf">${f}</b>${c.t ? `<em class="pycx t${PYD_CX.indexOf(c.t)}">${c.t[1]}</em>` : ""}`; });
  return h.replace('<div class="pywg">', `<div class="depodds pycxh"><h3>The Warden Codex</h3><p>Every Warden you defeat is studied. <b>Studied</b> at 1 defeat (+3% attack against it), <b>Known</b> at 3 (+6%), <b>Mastered</b> at 10 (+10%). Tap a portrait to open its page.</p><p class="note">${done} of 20 Mastered</p></div><div class="pywg">`); }; }
function pydCxShow(f) { const W = PYD_W[f], d = PYD.d; if (!W || !d) return; const beat = d.best >= f, c = pydCx(f), S0 = f >= 50 ? pydAllItems().filter(x => x.sg && pydWF(x.sgf || 0) === f) : [];
  const el = document.createElement("div"); el.className = "pycxm"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", W[0]);
  const pc = c.next ? Math.min(100, c.n / c.next[0] * 100) : 100;
  el.innerHTML = `<div class="pycxc"><div class="pycxa"><div style="background-image:url(art/pyd/w${f}.webp)${beat ? "" : ";filter:grayscale(.85) brightness(.35)"}"></div></div><button class="pyh-x pycxx" aria-label="Close">✕</button>
    <div class="pycxb"><small>Warden · floor ${f}</small><h3>${beat ? esc(W[0]) : "Unknown Warden"}</h3><p class="pycxl">${beat ? esc(W[1]) : `It waits on floor ${f}. Reach it to learn its name.`}</p>
    <dl class="kv"><dt>Defeats</dt><dd>${c.n}</dd><dt>Codex</dt><dd>${c.t ? `${c.t[1]} · +${Math.round(c.t[2] * 100)}% attack against it` : "Not yet studied"}</dd>${c.next ? `<dt>Next</dt><dd>${c.next[1]} at ${c.next[0]} defeat${c.next[0] > 1 ? "s" : ""} (+${Math.round(c.next[2] * 100)}%)</dd>` : ""}${f >= 50 ? `<dt>Signature</dt><dd>${S0.length ? S0.map(x => "#" + x.sg).join(", ") : "Not found yet"}</dd>` : ""}</dl>
    <div class="deppity"><i style="width:${pc}%"></i></div></div></div>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on")); const end = () => { el.classList.remove("on"); setTimeout(() => el.remove(), 500); };
  el.addEventListener("click", e => { if (e.target === el || e.target.closest(".pycxx")) end(); }); }
/* the Signature Book */
function pydBookHTML(d) { const all = pydAllItems().filter(x => x.sg), fl = Object.keys(PYD_W).map(Number).filter(f => f >= 50), have = fl.filter(f => all.some(x => pydWF(x.sgf || 0) === f)).length;
  return `<div class="depodds"><h3>The Signature Book</h3><p>Eleven Wardens guard a Signature piece of their own, from floor 50 down. Each one is numbered for the whole galaxy. Pieces you sell leave the book; pieces you buy on the Exchange fill it.</p><p class="note">${have} of 11 pages filled${PYD.top && PYD.top.sigs != null ? ` · ${fmt(PYD.top.sigs)} Signatures found in the galaxy` : ""}</p></div>
    <div class="pybk">${fl.map(f => { const W = PYD_W[f], L = all.filter(x => pydWF(x.sgf || 0) === f), seen = d.best >= f || L.length > 0;
      return `<div class="pybp${L.length ? " own" : ""}"><div class="pybi" style="background-image:url(art/pyd/w${f}.webp)${seen ? "" : ";filter:grayscale(.85) brightness(.32)"}"></div><div class="pybt"><small>Floor ${f}</small><b>${seen ? esc(W[0]) : "Unknown Warden"}</b>${L.length ? L.map(x => `<span>✦ #${x.sg} · ${esc(FS_SLOT[x.s] ? FS_SLOT[x.s][1] : x.s)}${x.kst ? " " + "★".repeat(+x.kst) : ""}</span>`).join("") : `<i>Empty page</i>`}</div></div>`; }).join("")}</div>`; }
/* Keeper Binding, beside the Trade-Up Contract */
function pydBindHTML() { const f = fsOf(), eq = new Set(Object.values(f.eq || {})), V = f.inv.filter(x => x.set === "vkp" && x.sid), T = PYD.bt ? V.find(x => x.id === PYD.bt) : null;
  const food = T ? V.filter(x => x.id !== T.id && x.s === T.s && x.t >= T.t && !eq.has(x.id) && !x.lk && !x.sg) : [], F = T && PYD.bf ? food.find(x => x.id === PYD.bf) : null, st = T ? +T.kst || 0 : 0;
  const card = (x, act, on) => `<button class="pybd${on ? " on" : ""}" data-act="${act}" data-id="${x.id}" style="--tc:${FS_TIER[x.t][1]}"><b>${esc(fsItemName(x).replace(/ ★+$/, ""))}</b><small>${FS_TIER[x.t][0]} · ${esc(FS_SLOT[x.s] ? FS_SLOT[x.s][1] : x.s)}${eq.has(x.id) ? " · worn" : ""}</small>${pydStars(x.kst)}</button>`;
  return `<div class="depodds pybh"><h3>Keeper Binding</h3><p>Bind a second Vaultkeeper piece of the same slot, of the same tier or higher, into another. The second piece is used up; the first gains a <b>Keeper Star</b>: +3% to its stats, up to five.</p></div>
    <div class="pybst"><span>1 · The piece to strengthen</span>${T ? `<button class="btn ghost sm" data-act="pydBT" data-id="">Change</button>` : ""}</div>
    ${T ? `<div class="pybsel">${card(T, "pydBT", true)}<div class="pybgain">${st >= 5 ? "Fully bound" : `${pydStars(st)} → ${pydStars(st + 1)}<small>+${st * 3}% → +${(st + 1) * 3}% stats</small>`}</div></div>`
      : `<div class="pybl">${V.length ? V.map(x => card(x, "pydBT", false)).join("") : `<p class="note">No Vaultkeeper pieces yet. They come from the Depths and its Wardens.</p>`}</div>`}
    ${T && st < 5 ? `<div class="pybst"><span>2 · The piece to bind into it</span></div><div class="pybl">${food.length ? food.map(x => card(x, "pydBF", F && F.id === x.id)).join("") : `<p class="note">No free ${esc(FS_SLOT[T.s] ? FS_SLOT[T.s][1] : T.s)} piece of ${FS_TIER[T.t][0]} or higher to bind. Worn, locked and Signature pieces stay out.</p>`}</div>
      <button class="btn wide amber" data-act="pydBind" ${F && !PYD.busy ? "" : "disabled"}>${PYD.busy ? "Binding…" : F ? "Bind" : "Choose a piece"}</button>` : ""}`; }
{ const t1 = pydTuHTML; pydTuHTML = function () { return pydBindHTML() + `<h2 class="sec">Trade-Up Contract</h2>` + t1.apply(this, arguments); }; }
{ const e0 = pydErr; pydErr = function (e) { return ({ slot: "Both pieces must be the same slot.", max: "That piece has all five Keeper Stars." })[e] || (e === "tier" && PYD.bt ? "The bound piece must be the same tier or higher." : e0.apply(this, arguments)); }; }
setTimeout(() => Object.assign(ACT, {
  pydCx: dd => pydCxShow(+dd.f),
  pydBT: dd => { PYD.bt = dd.id || null; PYD.bf = null; renderSheet(); },
  pydBF: dd => { PYD.bf = PYD.bf === dd.id ? null : dd.id; renderSheet(); },
  pydBind: () => { const f = fsOf(), T = f.inv.find(x => x.id === PYD.bt), F = f.inv.find(x => x.id === PYD.bf); if (PYD.busy || !T || !F || !T.sid || !F.sid || !window.udfXc.depBind) return;
    if (Object.values(f.eq || {}).includes(F.id)) { toast("Take that piece off first.", "warn"); return; }
    PYD.busy = true; renderSheet(); window.udfXc.depBind(T.sid, F.sid, xcKey()).then(r => { PYD.busy = false; if (r && r.v) invMirror(r.v); if (r && r.err) { toast(pydErr(r.err), "warn"); renderSheet(); return; }
      PYD.bf = null; const it = fsOf().inv.find(y => y.sid === r.id); if (it) PYD.bt = it.id; pydSfx("chime", 3); setTimeout(() => pydSfx("chime", 5), 380); toast(`Keeper Star ${r.kst} bound${it ? ` · ${fsItemName(it)}` : ""}.`, "win"); fsBump(); dirty(); renderSheet(); })
      .catch(() => { PYD.busy = false; toast("Couldn't reach the Exchange. Try again.", "warn"); renderSheet(); }); } }), 40);
document.head.insertAdjacentHTML("beforeend", `<style>
.pydx .deptabs{grid-template-columns:repeat(7,minmax(0,1fr))}.pydx .deptabs [data-t=book]::before{content:"✠"}.pydx .deptabs [data-t=tu]::before{content:"⚒"}
@media (max-width:520px){.pydx .deptabs{grid-template-columns:repeat(4,minmax(0,1fr))}}
[data-act=pydCx]{cursor:pointer}[data-act=pydCx]:focus-visible{outline:2px solid #ffd36a;outline-offset:2px}
.pycx{position:absolute;top:6px;right:6px;font-style:normal;font-size:.62rem;letter-spacing:.12em;text-transform:uppercase;padding:2px 7px;border-radius:999px;background:rgba(10,8,5,.8);border:1px solid rgba(232,194,90,.5);color:#e8c25a}.pycx.t1{color:#ffe08a;border-color:rgba(255,220,130,.7)}.pycx.t2{color:#1a1206;background:linear-gradient(180deg,#ffe7a8,#d8a640);border-color:#ffe7a8}
.pycxm{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:16px max(16px,env(safe-area-inset-left,0px));background:rgba(3,2,1,.78);opacity:0;transition:opacity .5s ease}.pycxm.on{opacity:1}
.pycxc{position:relative;width:min(560px,100%);max-height:90vh;overflow:auto;border-radius:14px;border:1px solid rgba(232,194,90,.45);background:linear-gradient(180deg,#16110a,#080604);box-shadow:0 20px 50px rgba(0,0,0,.7);transform:translateY(12px);transition:transform .6s ease}.pycxm.on .pycxc{transform:none}
.pycxa{position:relative;aspect-ratio:16/9;overflow:hidden}.pycxa div{position:absolute;inset:-4% -6%;background:center/cover no-repeat;animation:pyhpan 40s ease-in-out infinite}.pycxa::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#16110a,transparent 45%)}
.pycxx{position:absolute;top:10px;right:10px;z-index:2}.pycxb{padding:4px 16px 16px;display:grid;gap:6px}.pycxb small{letter-spacing:.24em;text-transform:uppercase;color:#d8b870;font-size:.66rem}.pycxb h3{margin:0;font:700 clamp(20px,5vw,28px)/1.1 Georgia,serif;color:#fff0cc}.pycxl{margin:0;color:#cbb98e;font-style:italic}
.pybk{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin:8px 0}.pybp{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px;align-items:center;padding:8px;border-radius:10px;border:1px solid rgba(232,194,90,.18);background:linear-gradient(160deg,#16120b,#080604)}
.pybp.own{border-color:rgba(255,220,130,.6);box-shadow:0 0 16px rgba(255,200,90,.12)}.pybi{aspect-ratio:16/10;border-radius:7px;background:#0a0806 center/cover no-repeat}.pybt{display:grid;gap:2px;min-width:0}.pybt small{color:#a99a72;font-size:.66rem;letter-spacing:.12em;text-transform:uppercase}.pybt b{color:#f3e3c3;font-size:.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pybt span{color:#ffe08a;font-size:.8rem}.pybt i{color:#6f6450;font-size:.78rem}
.pyst{color:#ffd36a;letter-spacing:.06em;text-shadow:0 0 6px rgba(255,200,90,.4)}.pyst i{font-style:normal;color:rgba(232,194,90,.22);text-shadow:none}
.pybst{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0 6px}.pybst span{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:#d8b870}
.pybl{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px}.pybd{display:grid;gap:2px;text-align:left;padding:9px;border-radius:10px;border:1px solid color-mix(in srgb,var(--tc) 45%,transparent);background:linear-gradient(160deg,#1a150d,#0a0806);color:#f0e2bf;font:inherit;cursor:pointer;min-width:0}
.pybd b{font-size:.84rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pybd small{color:#a99a72;font-size:.72rem}.pybd.on{border-color:#ffe08a;box-shadow:0 0 14px rgba(255,200,90,.3),inset 0 0 10px rgba(255,200,90,.1)}
.pybsel{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center}.pybgain{display:grid;justify-items:center;gap:2px;font-size:.9rem;padding:0 6px}.pybgain small{color:#bba878;font-size:.72rem}
@media (max-width:440px){.pybsel{grid-template-columns:1fr}.pybp{grid-template-columns:80px minmax(0,1fr)}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1169 ok")
