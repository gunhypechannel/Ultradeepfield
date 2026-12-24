"""v1302/v1303 docs/udf-supabase.js gains window.udfBk: bounties, Loot Keys and the chest (tools/sql/bk_v1.sql), Collector rank,
and the theme-line finds (th_roll in tools/sql/th_v1.sql). Run once: python3 tools/patches/bk_supa.py docs/udf-supabase.js"""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/udf-supabase.js"; s = open(p).read()
if "window.udfBk" in s: print("bk_supa already applied"); sys.exit(0)
a = "  window.udfBd = { /* v1187 Best Dressed */"
assert s.count(a) == 1
b = """  window.udfBk = { /* v1302 bounties, Loot Keys, Collector rank; v1303 theme-line finds */
    view: function () { return need().then(function () { return run(sb.rpc("bk_view")); }); },
    claim: function (per, i) { return need().then(function () { return run(sb.rpc("bk_claim", { p_per: String(per), p_i: i | 0 })); }); },
    open: function (key) { return need().then(function () { return run(sb.rpc("bk_open", { p_key: key })); }); },
    collPut: function (n) { return need().then(function () { return run(sb.rpc("bk_coll_put", { p_name: String(n || "").slice(0, 40) })); }); },
    collTop: function () { return need().then(function () { return run(sb.rpc("bk_coll_top")); }); },
    collOf: function (u) { return need().then(function () { return run(sb.rpc("bk_coll_of", { p_uid: u })); }); },
    thRoll: function (line, arg, kill, key) { return need().then(function () { return run(sb.rpc("th_roll", { p_line: line, p_arg: arg == null ? null : String(arg), p_kill: !!kill, p_key: key })); }); }
  };
"""
s = s.replace(a, b + a); open(p, "w").write(s); print("bk_supa ok")
