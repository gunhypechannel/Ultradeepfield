"""v1299-v1300 the server calls for Mythic living loot, Exotic traits (tools/sql/lv_v1.sql) and Celestial legends (tools/sql/cl_v1.sql),
as window.udfLt in docs/udf-supabase.js. The game feature-detects them (it works without the SQL applied). Run once:
python3 tools/patches/lt_supa.py docs/udf-supabase.js"""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/udf-supabase.js"; s = open(p).read()
if "window.udfLt" in s: print("lt_supa: already there"); sys.exit(0)
a = "  /* v1148 the Exchange calls added since v1132"
assert s.count(a) == 1, s.count(a)
b = """  /* v1299-v1300 living loot: Mythic kill counters and awakenings, Exotic traits and Prism Dust (lv_v1.sql); Celestial legends (cl_v1.sql) */
  window.udfLt = {
    lvMine: function () { return need().then(function () { return run(sb.rpc("lv_mine")); }); },
    lvKill: function (ids, n, key) { return need().then(function () { return run(sb.rpc("lv_kill", { p_ids: ids || [], p_n: Math.max(0, Math.round(n || 0)), p_key: key })); }); },
    lvReroll: function (id, key) { return need().then(function () { return run(sb.rpc("lv_reroll", { p_id: id, p_key: key })); }); },
    clMine: function () { return need().then(function () { return run(sb.rpc("cl_mine")); }); },
    clHall: function () { return need().then(function () { return run(sb.rpc("cl_hall")); }); },
    clGet: function (sn) { return need().then(function () { return run(sb.rpc("cl_get", { p_sn: sn | 0 })); }); }
  };
"""
s = s.replace(a, b + a, 1); open(p, "w").write(s); print("lt_supa ok")
