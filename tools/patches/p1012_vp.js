/* ---------- v1012 the Void Pass remastered for eight-week seasons (owner: "we need to remaster the void pass rewards for 8 weeks") ----------
   The pass was built for four weeks (40 tiers). Now it has 64 tiers, eight a week, for the same total XP (2,500 a tier), so a reward lands
   about every day. Every eighth tier closes a week of the season with a Week Cache (a bigger chest that grows week by week), which matches
   the season's eight weekly map changes. The cosmetics are spread across the eight weeks instead of four; the final tier (64) keeps the
   season's animated skin and the big shard payout. Free: about ◆118 over the season (was ◆80), the free frame (tier 16), the title Void
   Walker (tier 24), the free warp trail (tier 48). Premium: about ◆609 (was ◆490), the price stays ◆500, so it still more than pays back.
   Buying a tier costs ◆15 and ten tiers ◆120 (tiers are smaller now). Progress already earned this season carries over: XP is unchanged, so
   a player simply finds more tiers unlocked. */
const VP_WK_N = 8;
const VP_WKF = w => ({ shards: w >= 8 ? 25 : 8, item: w >= 6 ? "mb3" : "mb2", m: 50000 * w, c: 32000 * w, g: 12000 * w });
const VP_WKP = ["o_staff_7", "mb3", "pAll_gold", "mb3", "o_staff_7", "pAll_gold", "mb3"];
vpReward = function (i, prem, si = vpSeason()) { const t = i + 1, sx = seaCos(si), w = Math.ceil(t / VP_WK_N);
  if (!prem) { if (t === 24) return { shards: 5, title: "Void Walker" };
    const r = t % VP_WK_N === 0 ? VP_WKF(w) : t % 4 === 0 ? { shards: 4 } : [{ item: "crateM" }, { item: "xb_bronze" }, { item: "crateC" }, { item: "xf_bronze" }, { item: "crateG" }, { item: "xr_bronze" }, { m: 60000 * Math.ceil(t / 12), c: 40000 * Math.ceil(t / 12), g: 15000 * Math.ceil(t / 12) }, { item: "xs_bronze" }][i % 8];
    if (t === 16) r.cos = "frameF" + sx; if (t === 48) r.cos = "trailF" + sx; return r; }
  if (t === 40) return { shards: 15, title: vpInfo(si)[3] }; if (t === 56) return { shards: 15, look: si };
  if (t === VP_TIERS) return { shards: 150, skin: vpInfo(si)[2], cos: "skinx" + sx };
  const r = t % VP_WK_N === 0 ? { shards: 15, item: VP_WKP[w - 1] || "mb3" } : { shards: 6, item: ["xb_silver", "xs_silver", "xr_silver", "bf_silver", "mb2", "xf_gold", "boost5", "bm_gold", "bc_gold", "bg_gold"][i % 10] };
  if (COS_PT[t]) r.cos = COS_PT[t] + sx; return r; };
/* the premium cosmetics, spread over eight weeks (tier 64: the animated skin) */
for (const k in COS_PT) delete COS_PT[k]; Object.assign(COS_PT, { 1: "banner", 8: "frame", 16: "trail", 20: "wheel", 24: "adv", 32: "laser", 36: "clip", 48: "aura" });
{ const c0 = cosDef; cosDef = function (id) { const d = c0.apply(this, arguments); if (d && d.free) d.tier = d.k === "frame" ? 16 : 48; return d; }; }
/* a week's chest is marked in the track */
{ const s0 = vpBody0; vpBody0 = function (T) { let h = s0.apply(this, arguments);
    try { h = h.replace(/<div class="vpt([^"]*)"><b>(\d+)<\/b>/g, (m, c, n) => +n % VP_WK_N === 0 ? `<div class="vpt${c} vpwk"><b>${n}</b><i class="vpwkl">Week ${+n / VP_WK_N}</i>` : m); } catch (e) {}
    return h; }; }
{ const st = document.createElement("style"); st.textContent = `.vpt.vpwk{box-shadow:inset 0 0 0 1px var(--vc,#7af4ff),0 0 14px color-mix(in srgb,var(--vc,#7af4ff) 35%,transparent);border-radius:10px}
.vpwkl{display:block;font-style:normal;font-size:.62rem;letter-spacing:.08em;text-transform:uppercase;color:var(--vc,#7af4ff);opacity:.9}`; document.head.appendChild(st); }
