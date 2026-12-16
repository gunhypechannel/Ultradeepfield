"""v1224 THE EMPIRE ORIGINS BRIDGE (UDF side).
Empire Origins (EO) is the last Eclipse; UDF is the next one. EO's "Continue in Ultra Deep Field" button opens
  https://gunhypechannel.github.io/Ultradeepfield/?eo=<code>
with an EO1 code (EO1-<10 chapters H/C/->-<5 seal strengths base 36>) or an EO2 code (EO2-<base64url JSON>-<4-char check>;
the check is FNV-1a 32 of "udf-eo-bridge|" + JSON, mod 36^4, base 36). Spec: Empire Origins repo, BRIDGE_UDF.md.
This patch reads the code (before or after sign-in), checks it, strips it from the address, keeps the best values per
EO empire on the account (S.eo), and opens the Founder's Legacy: a page in the Archives that shows what that empire did
and pays small rewards once per EO empire. The Advisor greets the Founder once (after the Academy if it is still running).
Codes can be faked (EO's salt is public), so every reward is small, only three EO empires pay out per account (every old EO1 code counts as one), and the Void Shards from EO's Founder's Vault are
capped at 100 a season across all EO empires. Lines follow the approved bridge spec ("In the age of empires, ... held");
they are text only (no voice yet). GAME_V 1224."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1224;", s); assert k == 1

JS = r'''/* v1224 the Empire Origins bridge: ?eo= codes, the Founder's Legacy, small rewards once per EO empire */
const EO_CH = ["The Ancient Guardians", "OMEGA-0, the First Cube", "The Elemental Sovereigns", "The Brood Matriarch", "The Buried Colossus", "The Event Horizon Wyrm", "The Shard Colossus", "Morvath, the Hollow King", "Eryndor, the Gate Sovereign", "Solkaris, the Sun Devourer"];
const EO_SEAL = ["Flame", "Light", "Roots", "Storms", "Void"];
const EO_AGE = ["Stone", "Bronze", "Iron", "Classical", "Medieval", "Renaissance", "Industrial", "World War", "Modern", "Space"];
const EO_SH_CAP = 100; /* Void Shards from EO vaults, per season, all EO empires together */
function eoFnv(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
function eoInt(v, lo, hi) { v = Math.floor(+v || 0); return Math.max(lo, Math.min(hi, v)); }
function eoB36(v) { const n = parseInt(String(v || "0"), 36); return isFinite(n) && n > 0 ? n : 0; }
/* -> {id, n, c, s, e, l, vs, vn, k, r, t} or null */
function eoParse(code) { try { code = String(code || "").trim(); let m = /^EO1-([HC-]{10})-([0-9a]{5})$/.exec(code);
    if (m) return { v: 1, id: "eo1", n: "", c: m[1], s: m[2], e: -1, l: 0, vs: 0, vn: 0, k: 0, r: 0, t: 0 };
    m = /^EO2-([A-Za-z0-9_-]+)-([0-9a-z]{4})$/.exec(code); if (!m || m[1].length > 2000) return null;
    let b = m[1].replace(/-/g, "+").replace(/_/g, "/"); while (b.length % 4) b += "=";
    const json = decodeURIComponent(escape(atob(b))); if ((eoFnv("udf-eo-bridge|" + json) % 1679616).toString(36).padStart(4, "0") !== m[2]) return null;
    const o = JSON.parse(json); if (!o || o.v !== 2 || !/^[0-9a-z]{1,4}$/.test(String(o.id))) return null;
    const c = /^[HC-]{10}$/.test(o.c) ? o.c : "----------", sv = /^[0-9a]{5}$/.test(o.s) ? o.s : "00000";
    return { v: 2, id: String(o.id), n: String(o.n || "").replace(/[<>&"]/g, "").slice(0, 32), c, s: sv, e: eoInt(o.e, 0, 9), l: eoB36(o.l), vs: eoInt(o.vs, 0, 1e7), vn: eoInt(o.vn, 0, 1e5), k: eoInt(o.k, 0, 1e6), r: eoInt(o.r, 0, 1e4), t: eoB36(o.t) };
  } catch (e) { return null; } }
/* read ?eo= at load (signed in or not), keep it until the account is ready, take it out of the address */
(() => { try { const q = new URLSearchParams(location.search), code = q.get("eo"); if (!code) return;
    if (eoParse(code)) localStorage.setItem("udfEoPend", code); q.delete("eo"); const r = q.toString();
    history.replaceState(null, "", location.pathname + (r ? "?" + r : "") + location.hash); } catch (e) {} })();
function eoS() { S.eo = S.eo || { ids: {}, last: "", sh: {} }; S.eo.ids = S.eo.ids || {}; S.eo.sh = S.eo.sh || {}; return S.eo; }
/* merge a code into the account: best values seen for that EO empire */
function eoTake(o) { const E = eoS(), R = E.ids[o.id] || (E.ids[o.id] = { n: "", c: "----------", s: "00000", e: -1, l: 0, vs: 0, vn: 0, k: 0, r: 0, got: {}, vsCr: 0, at: now() });
  if (o.n) R.n = o.n; R.c = R.c.split("").map((x, i) => (x === "H" || o.c[i] === "H") ? "H" : (x === "C" || o.c[i] === "C") ? "C" : "-").join("");
  R.s = o.s; R.e = Math.max(R.e, o.e); if (o.l) R.l = R.l || o.l; for (const k of ["vs", "vn", "k", "r"]) R[k] = Math.max(R[k] || 0, o[k] || 0); R.seen = now(); E.last = o.id; return R; }
function eoHeld(R) { return R.c.split("").filter(x => x === "H").length; }
function eoCracked(R) { return R.c.split("").filter(x => x === "C").length; }
function eoSeals(R) { return R.s.split("").map(x => parseInt(x, 36) * 10); }
/* rewards, each once per EO empire: [key, label, test, reward] ; reward {m,c,g} resources, ttl a title, sh Void Shards */
function eoRewards(R) { const e = Math.max(0, R.e), h = eoHeld(R), out = [];
  out.push(["found", "The Founder's welcome", true, { m: 800 * (e + 1), c: 500 * (e + 1), g: 250 * (e + 1), ttl: "Founder" }]);
  for (const [n, k] of [[3, "h3"], [6, "h6"], [10, "h10"]]) out.push([k, `${n} seals held`, h >= n, n === 10 ? { m: 8000, c: 5000, g: 2500, ttl: "The Seals Held" } : { m: 650 * n, c: 400 * n, g: 200 * n }]);
  if (R.e >= 0) out.push(["space", "Reached the Space Age", R.e >= 9, { m: 5000, c: 3000, g: 1500 }]);
  out.push(["launch", "Launched to the Deep Field", !!R.l, { m: 4000, c: 3000, g: 2000, ttl: "Beyond the Stars" }]);
  for (const [n, k] of [[10, "k10"], [50, "k50"], [200, "k200"]]) out.push([k, `${n} invaders beaten`, R.k >= n, { m: 25 * n + 750, c: 15 * n + 450, g: 8 * n + 220 }]);
  for (const [n, k] of [[1, "r1"], [3, "r3"], [10, "r10"]]) out.push([k, `${n} raid giant${n > 1 ? "s" : ""} fought`, R.r >= n, { m: n === 10 ? 6000 : 1500 * n, c: n === 10 ? 3600 : 900 * n, g: n === 10 ? 1800 : 450 * n }]);
  return out; }
function eoShSeason() { try { return String(vpSeason(now())); } catch (e) { return String(Math.floor(now() / (56 * 864e5))); } }
function eoShDue(R) { return Math.max(0, Math.floor((R.vs - (R.vsCr || 0)) / 10)); }
function eoShLeft() { const E = eoS(), k = eoShSeason(); return Math.max(0, EO_SH_CAP - (E.sh[k] || 0)); }
function eoRwTxt(w) { const a = []; if (w.m) a.push(fmt(w.m) + " metal"); if (w.c) a.push(fmt(w.c) + " crystal"); if (w.g) a.push(fmt(w.g) + " gas"); if (w.ttl) a.push(`the title “${w.ttl}”`); return a.join(" · "); }
function eoClaim(id, key) { const E = eoS(), R = E.ids[id]; if (!R) return; R.got = R.got || {}; E.cl = E.cl || [];
  if (!E.cl.includes(id)) { if (E.cl.length >= 3) return toast("Rewards come from up to three Empire Origins empires."); E.cl.push(id); }
  if (key === "vault") { const due = eoShDue(R), n = Math.min(due, eoShLeft()); if (n <= 0) return toast(due ? "This season's Founder's Vault shards are already in." : "Nothing in the vault yet."); const sk = eoShSeason();
    E.sh[sk] = (E.sh[sk] || 0) + n; R.vsCr = (R.vsCr || 0) + n * 10; S.shards = (S.shards || 0) + n; note(`The Founder's Vault: +◆${n} Void Shards.`, "win"); dirty(); renderSheet(); return; }
  const it = eoRewards(R).find(x => x[0] === key); if (!it || !it[2] || R.got[key]) return; R.got[key] = now(); const w = it[3];
  S.res.m += w.m || 0; S.res.c += w.c || 0; S.res.g += w.g || 0; if (w.ttl) { S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(w.ttl)) S.vpTitles.push(w.ttl); }
  note(`Founder's Legacy · ${it[1]}: ${eoRwTxt(w)}.`, "win"); dirty(); renderSheet(); }
/* the Advisor remembers the Founder (lines from the bridge spec; text only) */
function eoLines(R) { const h = eoHeld(R), c = eoCracked(R), sv = eoSeals(R), best = sv.indexOf(Math.max(...sv)), nm = R.n ? R.n : "your empire", L = [];
  if (h || c) L.push(`In the age of empires, ${nm} held ${h} of the ten seals${c ? `, and ${c} cracked` : ""}.`);
  if (Math.max(...sv) > 0) L.push(`The Seal of ${EO_SEAL[best]} held strongest of all.`);
  L.push(R.l ? "You remembered, Founder. You took me with you." : "I remember you, Founder. I spoke to you through the stones.");
  return L; }
function eoTick() { try { if (!S || !G.ready) return; const code = localStorage.getItem("udfEoPend"); if (code) { localStorage.removeItem("udfEoPend"); const o = eoParse(code); if (o) { const R = eoTake(o); R.hi = R.hi || 0; dirty(); if (tutOn()) toast("Your Empire Origins legacy is safe. Open it from the Archives.", "win"); } }
    const E = S.eo; if (!E || !E.last || tutOn() || G.cineOn) return; const R = E.ids[E.last]; if (!R || R.hi) return; R.hi = now(); dirty();
    say(eoLines(R)); setTimeout(() => { try { if (!sheet) openSheet({ type: "archives", id: "eo:legacy" }); } catch (e) {} }, 6500); } catch (e) {} }
setInterval(eoTick, 2500);
/* the Founder's Legacy page (the Archives sheet with id eo:legacy) */
function eoLegacyHTML() { const E = eoS(), ids = Object.keys(E.ids).sort((a, b) => (E.ids[b].seen || 0) - (E.ids[a].seen || 0));
  const hd = `<div class="hd archd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#e2c48a">Echoes of Empire Origins</div><h2>The Founder's Legacy</h2><p class="note">What your empire did in the age of empires, before the next Eclipse.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!ids.length) return hd + `<p class="note">No empire yet. In Empire Origins, open the Observatory and tap “Continue in Ultra Deep Field”.</p>`;
  return hd + ids.map(id => { const R = E.ids[id], sv = eoSeals(R), h = eoHeld(R);
    const ch = R.c.split("").map((x, i) => `<div class="eoch ${x === "H" ? "h" : x === "C" ? "c" : ""}"><b>${i + 1}</b><span>${esc(EO_CH[i])}</span><em>${x === "H" ? "Held" : x === "C" ? "Cracked" : "Not yet"}</em></div>`).join("");
    const seals = EO_SEAL.map((n, i) => `<div class="eosl"><span>${n}</span><i><b style="width:${sv[i]}%"></b></i><em>${sv[i]}%</em></div>`).join("");
    const rw = eoRewards(R).map(([k, l, ok, w]) => { const got = R.got && R.got[k]; return `<div class="eorw${got ? " got" : ok ? " ok" : ""}"><div><b>${esc(l)}</b><small>${esc(eoRwTxt(w))}</small></div>${got ? `<em>✓</em>` : ok ? `<button class="btn" data-act="eoClaim" data-id="${esc(id)}" data-k="${k}">Claim</button>` : `<em>🔒</em>`}</div>`; }).join("");
    const due = eoShDue(R), left = eoShLeft();
    const vault = R.vs ? `<div class="eorw${due && left ? " ok" : ""}"><div><b>The Founder's Vault</b><small>${fmt(R.vs)} Starshards put in · ◆${fmt(Math.floor((R.vsCr || 0) / 10))} received · up to ◆${EO_SH_CAP} a season</small></div>${due && left ? `<button class="btn" data-act="eoClaim" data-id="${esc(id)}" data-k="vault">◆${Math.min(due, left)}</button>` : `<em>${due ? "Next season" : "✓"}</em>`}</div>` : "";
    return `<div class="eocard"><div class="eohd"><b>${esc(R.n || "Your empire")}</b><small>${R.e >= 0 ? EO_AGE[R.e] + " Age · " : ""}${h} of 10 seals held${R.l ? " · launched to the Deep Field" : ""}${R.k ? ` · ${fmt(R.k)} invaders beaten` : ""}</small></div>
      <h3 class="sec">The First Eclipse</h3><div class="eochs">${ch}</div><h3 class="sec">The five seals</h3>${seals}<h3 class="sec">Rewards</h3>${vault}${rw}</div>`; }).join(""); }
function eoCardHTML() { const E = S && S.eo; if (!E || !E.last || !E.ids[E.last]) return ""; const R = E.ids[E.last], open = eoRewards(R).filter(x => x[2] && !(R.got && R.got[x[0]])).length + (eoShDue(R) && eoShLeft() ? 1 : 0);
  return `<button class="eolink" data-act="eoLegacy"><span class="eot"><b>The Founder's Legacy</b><small>${esc(R.n || "Your empire")} · ${eoHeld(R)} of 10 seals held${open ? ` · ${open} reward${open > 1 ? "s" : ""} waiting` : ""}</small></span><i>›</i></button>`; }
setTimeout(() => { try { Object.assign(ACT, { eoLegacy: () => openSheet({ type: "archives", id: "eo:legacy" }), eoClaim: d => eoClaim(d.id, d.k) }); } catch (e) {} }, 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.eolink{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:8px 0 12px;padding:12px 14px;border-radius:14px;border:1px solid #e2c48a66;background:linear-gradient(90deg,#2a2112cc,#14101acc);color:#f3e6c8;cursor:pointer}
.eolink .eot{flex:1;min-width:0}.eolink b{display:block;font-size:15px;color:#e2c48a}.eolink small{display:block;opacity:.8;font-size:12px;margin-top:2px}.eolink i{font-style:normal;font-size:22px;opacity:.7;margin-left:auto}
.eocard{border:1px solid #e2c48a44;border-radius:14px;padding:12px;margin:10px 0;background:#15111bcc}.eohd b{font-size:17px;color:#e2c48a}.eohd small{display:block;opacity:.8;margin-top:2px}
.eochs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.eoch{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;background:#ffffff0a;border:1px solid #ffffff14}
.eoch b{width:22px;height:22px;flex:none;border-radius:50%;display:grid;place-items:center;background:#ffffff14;font-size:12px}.eoch span{flex:1;font-size:12px;line-height:1.2}.eoch em{font-style:normal;font-size:11px;opacity:.7}
.eoch.h{border-color:#e2c48a88}.eoch.h b{background:#e2c48a;color:#1a1408}.eoch.h em{color:#e2c48a;opacity:1}.eoch.c{border-color:#ff7a6a66}.eoch.c em{color:#ff9a8a;opacity:1}
.eosl{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:13px}.eosl span{width:64px}.eosl i{flex:1;height:8px;border-radius:4px;background:#ffffff14;overflow:hidden}.eosl i b{display:block;height:100%;background:linear-gradient(90deg,#b88a3a,#f2d58a)}.eosl em{width:40px;text-align:right;font-style:normal;opacity:.8}
.eorw{display:flex;align-items:center;gap:10px;padding:8px 10px;margin:5px 0;border-radius:10px;background:#ffffff08;border:1px solid #ffffff10}.eorw>div{flex:1;min-width:0}.eorw b{display:block;font-size:13px}.eorw small{display:block;opacity:.7;font-size:11.5px}
.eorw em{font-style:normal;opacity:.7}.eorw.ok{border-color:#e2c48a66}.eorw.got{opacity:.55}
</style>`);
'''
rep("function shArch() {", JS + "\nfunction shArch() { if (sheet.id === \"eo:legacy\") return eoLegacyHTML();")
rep('''<p class="note">The oldest empires left records of things they saw in the sky. We called them myths. ${n1} of ${ARCH_ORD.length} records recovered · ${n2} interpreted.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>''',
'''<p class="note">The oldest empires left records of things they saw in the sky. We called them myths. ${n1} of ${ARCH_ORD.length} records recovered · ${n2} interpreted.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${eoCardHTML()}''')
open(p, "w").write(s); print("p1224 ok")
