/* v1285 SIGNATURE COLOURS AND CACHE-ONLY SETS (owner: "Build it all", after the monster sets: a signature cosmetic per boss and
   cache-exclusive sets, Pocket Legends style).
   Every one of the 76 gear sets has a Signature Weapon Colour in its own two colours, found only by beating its monster (rolled on the
   server by cos_sig: hunts 1% (elite 2.5%), Titans 3%, season boss kills 4%, world-boss kills 3%, patrols, pirates and Cubes 0.5%;
   at most 2 a day). Numbered, tradeable on the Exchange, previewed on the Armory stage like any weapon colour.
   The Vanity Caches each have a set found nowhere else: the Void Cache set (Mythic) and the Astral Cache set (Exotic), four pieces each
   (thruster, firing effect, weapon colour, arrival), drawn with the Armory's own effects in each cache's colours. A cache gives one of
   its set's pieces 12% of the time (cos_cache on the server), otherwise a Locker cosmetic as before. */
const CS_RAR = k => /^b/.test(k) ? 6 : /^[ts]$/.test((typeof MS_KIND !== "undefined" && MS_KIND[k]) || "") ? 5 : 4;
const csRGB = hex => { const c = parseInt(String(hex).slice(1), 16); return [c >> 16 & 255, c >> 8 & 255, c & 255]; };
const csMix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
/* the cache sets: an Armory effect each, in the cache's colours */
const CS_CACHE = {
  void: { n: "Void Cache", rar: 6, o: "140,70,255", o2: "30,10,70", c: "rgba(236,222,255,1)", mc: 0x8c46ff, mc2: 0xe8dcff, from: { th: "th_voidfire", wf: "wf_horizon", wa: "wa_rift" } },
  astral: { n: "Astral Cache", rar: 7, o: "255,210,120", o2: "120,200,255", c: "rgba(255,248,226,1)", mc: 0xffd278, mc2: 0xfff6dc, from: { th: "th_firstborn", wf: "wf_firstborn", wa: "wa_solar" } } };
function csCacheDefs() { const out = {};
  for (const t in CS_CACHE) { const C = CS_CACHE[t], only = `${C.n}s only`;
    out[`cx_${t}_th`] = Object.assign({}, IA_TH[C.from.th], { n: `${C.n} Thruster`, rar: C.rar, o: C.o, c: C.c, mc: C.mc, mc2: C.mc2, src: only, d: `Found only in ${C.n}s.`, cx: t });
    out[`cx_${t}_wf`] = Object.assign({}, IA_TH[C.from.wf], { n: `${C.n} Firing Effect`, rar: C.rar, o: C.o, c: C.c, src: only, d: `Found only in ${C.n}s.`, cx: t });
    out[`cx_${t}_wc`] = { fam: "wcol", n: `${C.n} Weapon Colour`, rar: C.rar, o: C.o, o2: C.o2, c: "rgba(255,255,255,1)", fx: "dual", src: only, d: `Shots alternate between the ${C.n}'s two colours. Found only in ${C.n}s.`, cx: t };
    out[`cx_${t}_wa`] = Object.assign({}, IA_TH[C.from.wa], { n: `${C.n} Arrival`, rar: C.rar, o: C.o, c: C.c, src: only, d: `Found only in ${C.n}s.`, cx: t }); }
  return out; }
/* the signature colours: one per gear set */
function csSigDefs() { const out = {};
  for (const k in BSET) { const B = BSET[k], a = csRGB(B.col), names = [...new Set(B.src.map(x => x[0] === "c" && x.length === 2 ? "ovl" : x).map(bsSrcName))], who = names.length > 2 ? names.slice(0, 2).join(", ") + " and more" : names.join(" and ");
    out["wc_" + k] = { fam: "wcol", n: `${B.n} Weapon Colour`, rar: CS_RAR(k), o: a.join(","), o2: csMix(a, [255, 255, 255], .55).join(","), c: "rgba(255,255,255,1)", fx: "dual", src: who, d: `The ${B.n} set's signature colours, found only by beating ${who}.`, sig: k }; }
  return out; }
setTimeout(() => { try { const C = csCacheDefs(), G0 = csSigDefs(); Object.assign(IA_TH, C, G0);
    for (const k in C) { const f = C[k].fam || "thruster"; (f === "thruster" ? IA_ORDER : f === "wpn" ? IA_WORDER : f === "wcol" ? IA_CORDER : IA_AORDER).push(k); }
    for (const k in G0) IA_CORDER.push(k);
    if (typeof XR_CACHE !== "undefined") for (const c of XR_CACHE) { const C0 = CS_CACHE[c[0]]; if (C0) c[4] += ` · 12% a${/^[AEIOU]/.test(C0.n) ? "n" : ""} ${C0.n} set piece`; }
    if (typeof IA_SRC !== "undefined") IA_SRC.sig = "its own monster"; } catch (e) { console.warn("cs", e); } }, 0);
/* after a fight with a set's monster, the server rolls its signature colour */
function csSigOf(rep) { if (!rep || rep.test) return null; const m = typeof msKeyOf === "function" ? msKeyOf(rep) : null; if (m) return { key: m.key, kill: m.kill, el: m.el };
  if (rep.wb && rep.wbSeg) { const seg = rep.wbSeg[0] - rep.wbSeg[1]; return seg > 0 ? { key: rep.wb, kill: rep.wbSeg[1] === 0, el: false } : null; }
  if (rep.omega && rep.omSeg) { const seg = rep.omSeg[0] - rep.omSeg[1]; return seg > 0 ? { key: "omega", kill: rep.omSeg[1] === 0, el: false } : null; } return null; }
async function csSigRoll(rep) { const s = csSigOf(rep); if (!s || !BSRC[s.key] || !S || typeof iaOnline !== "function" || !iaOnline() || !window.udfXc.cosSig) return;
  const key = ("s" + s.key + (rep.id || rep.at || now())).replace(/[^\w-]/g, "").slice(0, 70);
  try { const r = await window.udfXc.cosSig(s.key, s.kill, s.el, key); if (!r) return; if (r.v) iaSet(r.v);
    if (r.ok && r.got) { IA.justGot = r.got.id; setTimeout(() => iaReveal(r.got), 2600); S.log && S.log.unshift({ t: S.t, msg: `${iaName(r.got)} found in the fight with ${bsSrcName(s.key)}.`, kind: "win" }); changed = true; dirty(); } } catch (e) {} }
setTimeout(() => { if (typeof bsDrop !== "function") return; const d0 = bsDrop; bsDrop = function (rep) { const r = d0.apply(this, arguments); try { if (rep && !rep.test) setTimeout(() => csSigRoll(rep), 900); } catch (e) {} return r; }; }, 70);
