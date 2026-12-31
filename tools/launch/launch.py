# Launch day: python3 tools/launch/launch.py YYYY-MM-DD
# Sets supabase-config.js launch: (Season 1 starts that week) and reset: (bots restart, every older empire starts over once), and prints
# the server SQL to run (launch_reset.sql with the date filled in). Then rebuild and release as usual.
import re, sys, os
d = sys.argv[1]; assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", d), "date as YYYY-MM-DD"
R = os.path.dirname(os.path.abspath(__file__)); cfg = os.path.join(R, "..", "..", "docs", "supabase-config.js"); s = open(cfg).read()
s = re.sub(r'launch: "\d{4}-\d{2}-\d{2}"', f'launch: "{d}"', s)
s = re.sub(r'\n  reset: "[^"]*",[^\n]*', "", s)
s = re.sub(r'(launch: "%s",[^\n]*)' % d, lambda m: m.group(1) + f'\n  reset: "{d}", /* v1104 launch restart: bots from zero, every older empire starts over once */', s, count=1)
open(cfg, "w").write(s); print("supabase-config.js:", re.findall(r'(launch|reset): "([^"]+)"', s))
sql = open(os.path.join(R, "launch_reset.sql")).read().replace("__DAY__", d).replace("__D__", d.replace("-", ""))
open(os.path.join(R, "launch_reset_" + d + ".sql"), "w").write(sql); print("server SQL ready:", "tools/launch/launch_reset_" + d + ".sql")
