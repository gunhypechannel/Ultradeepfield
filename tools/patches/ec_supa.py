"""v1305/v1306 docs/udf-supabase.js gains window.udfEc: the economy's rules (bands, fees, the week's hunt) and display fusion
(tools/sql/ec_v1.sql, ec_v2.sql). Run once: python3 tools/patches/ec_supa.py docs/udf-supabase.js"""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/udf-supabase.js"; s = open(p).read()
if "window.udfEc" in s: print("ec_supa already applied"); sys.exit(0)
a = "  window.udfBk = { /* v1302 bounties, Loot Keys, Collector rank; v1303 theme-line finds */"
assert s.count(a) == 1
b = """  window.udfEc = { /* v1305 the loot economy: price bands, rarity fees, fusion; v1306 the week's hunt */
    rules: function () { return need().then(function () { return run(sb.rpc("ec_rules")); }); },
    fuse: function (ids, key) { return need().then(function () { return run(sb.rpc("ec_fuse", { p_ids: (ids || []).slice(0, 5).map(function (x) { return +x; }), p_key: key })); }); }
  };
"""
s = s.replace(a, b + a); open(p, "w").write(s); print("ec_supa ok")
