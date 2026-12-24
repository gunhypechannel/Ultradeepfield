/* ---------- v1308 SET MASTERY, THE COMPLETION REVEAL AND SET BADGES (owner: "everyone should want to grind for each set ... what innovative
   ways can we make it fun and addictive", approved plan: mastery, hybrid looks, the completion moment).
   - Mastery: every win while wearing 4+ pieces of a set adds to that set's mastery (S.stMas, in the save; wins are counted from S.wins so
     every kind of victory counts). Five levels (5, 15, 40, 90, 180 wins) make its hull effect brighter and more detailed; level 5 gives
     the title "<set> Master". Other commanders see your mastery (tech.stx).
   - The completion moment: when the 8th piece of a set goes on (the set ceremony of v1114), the full look is revealed slowly on your own
     flagship, the element sweeping over the hull with the set's own sound, and the set's badge joins your profile (S.bs8, tech.stb).
   - The Flagship tab's look card shows each worn set's effect ladder (2 / 4 / 6 / 8), its mastery and any blend; the Set Book shows each
     set's element and mastery under its card. ---------- */
const STM_TTL = k => `${BSET[k].n} Master`;
function stmOf() { if (!S) return {}; if (!S.stMas || typeof S.stMas !== "object") S.stMas = {}; return S.stMas; }
/* worn sets with 4 or more pieces */
function stmWorn() { try { if (!S || !S.fs || !fsBuilt()) return []; const c = fsSetCounts(fsEquipped(fsOf())); return Object.keys(c).filter(k => BSET[k] && c[k] >= 4); } catch (e) { return []; } }
function stmNext(w) { for (const n of SFX_MAS) if ((w | 0) < n) return n; return 0; }
/* wins since the last look are credited to every worn 4+ set */
function stmTick() { if (!S || !G.ready) return; const w = +S.wins || 0; if (S.stMasW == null || S.stMasW > w) { S.stMasW = w; return; } const d = Math.min(5, w - S.stMasW); if (d <= 0) return; S.stMasW = w;
  const M = stmOf(), ks = stmWorn(); if (!ks.length) return;
  for (const k of ks) { const l0 = sfxMasLvl(M[k]); M[k] = (M[k] | 0) + d; const l1 = sfxMasLvl(M[k]); if (l1 > l0) { const S2 = sfxSet(k);
      if (l1 >= 5) { S.vpTitles = S.vpTitles || []; const t = STM_TTL(k); if (!S.vpTitles.includes(t)) S.vpTitles.push(t); note(`${BSET[k].n} mastery 5 of 5: its ${SFX_FAMN[S2.fam].toLowerCase()} burn at their brightest, and the title "${t}" is yours.`, "win"); }
      else note(`${BSET[k].n} mastery ${l1} of 5: its ${SFX_FAMN[S2.fam].toLowerCase()} burn brighter on your flagship.`, "win"); } }
  STFX.mineK = ""; dirty(); }
setInterval(() => { try { stmTick(); } catch (e) {} }, 3000);
/* published: mastery of the worn 4+ sets ("tsol3.tshv1") and the completed sets' badges */
const stmPubX = () => { try { const M = stmOf(); return stmWorn().map(k => k + sfxMasLvl(M[k])).join(".").slice(0, 60); } catch (e) { return ""; } };
const stmPubB = () => { try { return Object.keys(S.bs8 || {}).filter(k => BSET[k]).join(".").slice(0, 240); } catch (e) { return ""; } };

/* ---------- the completion moment: the ceremony gains the full look, revealed slowly on your own flagship ---------- */
{ const c0 = bsCeremony; bsCeremony = function (k, lo) { const r = c0.apply(this, arguments); try { stmReveal(k); } catch (e) {} return r; }; }
function stmReveal(k) { let n = 0; const go = () => { const el = document.getElementById("bsdone"); if (!el) { if (n++ < 40) setTimeout(go, 500); return; } if (el.querySelector(".stmrev")) return;
    const art = (() => { try { const c = shipArtSoon("flagship", myAcc(), "side"); return c && c.toDataURL ? c.toDataURL("image/webp", .85) : null; } catch (e) { return null; } })(), S2 = sfxSet(k), t0 = performance.now() + 900;
    const box = el.querySelector(".bsdt"); if (!box) return; const st = document.createElement("div"); st.className = "stmrev"; st.style.setProperty("--sc", BSET[k].col);
    st.innerHTML = `<div class="stmstage"><canvas class="fslkfx" data-lk="${k}3" data-sfx="me" data-sfxrev="${t0}" aria-hidden="true"></canvas>${art ? `<img src="${art}" alt="">` : ""}</div><p class="stmbadge"><i></i>${esc(SFX_FAMN[S2.fam])} · the ${esc(BSET[k].n)} badge is on your profile</p>`;
    box.insertBefore(st, box.querySelector("small")); setTimeout(() => { try { sfxSound(S2, "complete"); } catch (e) {} }, 900); };
  setTimeout(go, 700); }

/* ---------- the Flagship tab: each worn set's ladder, mastery and blend ---------- */
{ const a0 = ascMixHTML; ascMixHTML = function (f) { let h = ""; try { h = stmCardHTML(f); } catch (e) {} return h + a0.apply(this, arguments); }; }
function stmCardHTML(f) { if (!S || !fsBuilt()) return ""; const c = fsSetCounts(fsEquipped(f)), ks = Object.keys(c).filter(k => BSET[k] && c[k] >= 2).sort((a, b) => c[b] - c[a]).slice(0, 2), D = sfxMine(), M = stmOf();
  if (!ks.length) return `<div class="stmc"><h2 class="sec">Set hull effects</h2><p class="note">Every set puts its own element on your hull: 2 pieces a tint and motes, 4 the element on the plates (flames, frost, magma, sandstorm, holo glyphs, sparks and more), 6 your shots carry it, 8 Ascension with its own entrance and a trail on the map. Wins while wearing 4+ pieces raise the set's mastery.</p></div>`;
  const rows = ks.map(k => { const S2 = sfxSet(k), n = c[k], w = M[k] | 0, l = sfxMasLvl(w), nx = stmNext(w), fam = SFX_FAMN[S2.fam], st = (j, t) => `<i class="${n >= j ? "on" : ""}"><b>${j}</b>${esc(t)}</i>`;
    return `<div class="stmr" style="--sc:${S2.col};--sc2:${S2.c3}"><div class="stmh"><b>${esc(BSET[k].n)}</b><small>${esc(fam)} · ${n}/8 worn</small></div>
      <div class="stml">${st(2, "Tint, motes")}${st(4, fam + " on the hull")}${st(6, "Shots carry it")}${st(8, "Ascension, entrance, map trail")}</div>
      <div class="stmm"><span>Mastery ${l}/5</span><u><s style="width:${nx ? Math.round(w / nx * 100) : 100}%"></s></u><small>${nx ? `${w}/${nx} wins wearing 4+` : `Max · "${esc(STM_TTL(k))}"`}</small></div></div>`; }).join("");
  const hy = D && D.b ? `<p class="stmhy">Blend: <b>${esc(D.hn)}</b> · ${esc(D.a.n)} + ${esc(D.b.n)}</p>` : ks.length > 1 ? `<p class="note">Wear 4 + 4 of two sets to blend their elements (fire and ice make steam, magma and sand obsidian glass).</p>` : "";
  return `<div class="stmc"><h2 class="sec">Set hull effects</h2>${rows}${hy}</div>`; }

/* ---------- the Set Book: each set's element and your mastery under its card ---------- */
{ const s0 = shSets; shSets = function () { const h = s0.apply(this, arguments); try { if (typeof h !== "string" || sheet.tab === "ws" || sheet.tab === "hall") return h; const M = stmOf();
    return h.replace(/(<div class="bscard[^>]*id="bs-(\w+)"[^>]*>)/g, (m0, a, k) => { if (!BSET[k]) return m0; const S2 = sfxSet(k), l = sfxMasLvl(M[k]); return a + `<div class="stmbk" style="--sc:${S2.col}"><i></i>${esc(SFX_FAMN[S2.fam])}${l ? ` · mastery ${l}/5` : ""}${(S.bs8 || {})[k] ? " · ✦ badge" : ""}</div>`; }); } catch (e) { return h; } }; }

/* ---------- the profile: completed sets as badges ---------- */
{ const p0 = bsProfHTML; bsProfHTML = function (P, uid, me) { const h = p0.apply(this, arguments); let b = ""; try { b = stmBadgesHTML(P, me); } catch (e) {} return h + b; }; }
function stmBadgesHTML(P, me) { const ks = (me ? Object.keys((S && S.bs8) || {}) : String((P && P.tech && P.tech.stb) || "").split(".")).filter(k => BSET[k]); if (!ks.length) return "";
  const ml = {}; if (me) { const M = stmOf(); for (const k of ks) ml[k] = sfxMasLvl(M[k]); } else String((P.tech || {}).stx || "").split(".").forEach(x => { const m = /^([a-z]+)(\d)$/.exec(x); if (m) ml[m[1]] = +m[2]; });
  return `<h2 class="sec">Set badges · ${ks.length}</h2><div class="stmbd">${ks.map(k => { const S2 = sfxSet(k); return `<span style="--sc:${S2.col};--sc2:${S2.c3}" title="${esc(BSET[k].n)} · ${esc(SFX_FAMN[S2.fam])}"><i></i><b>${esc(BSET[k].n)}</b><small>${esc(SFX_FAMN[S2.fam])}${ml[k] ? ` · ${"★".repeat(ml[k])}` : ""}</small></span>`; }).join("")}</div>`; }

(() => { const st = document.createElement("style"); st.textContent = `.stmc{margin:14px 0 6px}.stmr{border:1px solid color-mix(in srgb,var(--sc) 35%,transparent);border-left:3px solid var(--sc);border-radius:12px;padding:8px 10px;margin:6px 0;background:linear-gradient(120deg,color-mix(in srgb,var(--sc) 10%,#0b111c),#080d16)}
.stmh{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.stmh b{font:600 13.5px Oxanium,sans-serif;color:#fff}.stmh small{font-size:11.5px;color:var(--sc2)}
.stml{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:6px 0}.stml i{font-style:normal;font-size:10.5px;line-height:1.25;color:#7f93a6;padding:4px 5px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
.stml i b{display:block;font:700 12px Oxanium,sans-serif;color:#9fb0c0}.stml i.on{color:#e8f2fb;border-color:color-mix(in srgb,var(--sc) 55%,transparent);background:color-mix(in srgb,var(--sc) 14%,transparent)}.stml i.on b{color:var(--sc2)}
.stmm{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 8px;align-items:center}.stmm span{font:600 11.5px Oxanium,sans-serif;color:#e8f2fb}.stmm u{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}
.stmm u s{display:block;height:100%;background:linear-gradient(90deg,var(--sc),var(--sc2))}.stmm small{grid-column:1/-1;font-size:10.5px;color:#8fa6b8}.stmhy{font-size:12.5px;color:#cfe2f0;margin:4px 0}.stmhy b{color:#ffe9a8}
.stmbk{display:flex;align-items:center;gap:6px;font:600 11px Oxanium,sans-serif;color:var(--sc);letter-spacing:.03em;margin:0 0 4px}.stmbk i{width:8px;height:8px;border-radius:50%;background:var(--sc);box-shadow:0 0 6px var(--sc)}
.stmbd{display:flex;flex-wrap:wrap;gap:6px}.stmbd span{display:grid;grid-template-columns:22px minmax(0,1fr);column-gap:7px;align-items:center;padding:5px 9px 5px 6px;border-radius:10px;border:1px solid color-mix(in srgb,var(--sc) 45%,transparent);background:color-mix(in srgb,var(--sc) 10%,#0a0f18);max-width:100%}
.stmbd i{grid-row:1/3;width:22px;height:22px;clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%);background:radial-gradient(circle at 40% 35%,var(--sc2),var(--sc) 60%,#000 130%)}
.stmbd b{font:600 11.5px Oxanium,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.stmbd small{font-size:10px;color:var(--sc2);white-space:nowrap}
.stmrev{margin:6px 0 4px}.stmstage{position:relative;width:min(340px,78vw);aspect-ratio:2/1.1;margin:0 auto;border-radius:12px;overflow:hidden;background:radial-gradient(ellipse at 50% 60%,color-mix(in srgb,var(--sc) 18%,#05080f),#03060e 70%)}
.stmstage img{position:absolute;left:2%;top:6%;width:96%;height:88%;object-fit:contain}.stmstage canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
.stmbadge{display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;color:#e8f2fb;margin:6px 0 2px}.stmbadge i{width:12px;height:12px;clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%);background:var(--sc)}`; document.head.appendChild(st); })();
