"""v1297 / v1301: docs/udf-supabase.js gains udfXc.bmGet, bmBuy, bmBid (the dynamic Black Market and the Weekend Vault), trend (the
14-day price trend) and topAll (the best sales of all time). Server: tools/sql/bm_v1.sql. Run once: python3 tools/patches/bm_supa.py
docs/udf-supabase.js (it does nothing if they are already there)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/udf-supabase.js"; s = open(p).read()
if "bmGet:" in s: print("bm_supa: already there"); sys.exit(0)
a = '    blackBuy: function (slot, key) { return need().then(function () { return run(sb.rpc("xc_black_buy", { p_slot: slot, p_key: key })); }); },\n'
assert s.count(a) == 1, s.count(a)
b = a + ('    /* v1297 / v1301 the dynamic Black Market, the Weekend Vault, the 14-day price trend, the best sales of all time (tools/sql/bm_v1.sql) */\n'
  '    bmGet: function () { return need().then(function () { return run(sb.rpc("xc_bm_get")); }); },\n'
  '    bmBuy: function (slot, key) { return need().then(function () { return run(sb.rpc("xc_bm_buy", { p_slot: slot | 0, p_key: key })); }); },\n'
  '    bmBid: function (amt, key) { return need().then(function () { return run(sb.rpc("xc_bm_bid", { p_amt: Math.round(amt || 0), p_key: key })); }); },\n'
  '    trend: function (keys) { return need().then(function () { return run(sb.rpc("xc_trend", { p_keys: keys || [] })); }); },\n'
  '    topAll: function () { return need().then(function () { return run(sb.rpc("xc_top_all")); }); },\n')
s = s.replace(a, b); open(p, "w").write(s); print("bm_supa ok")
