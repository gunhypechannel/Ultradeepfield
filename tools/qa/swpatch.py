# v1140 open from the device's copy straight away; refresh in the background. Idempotent.
import sys
p = sys.argv[1]; s = open(p).read()
if "v1140" in s: print("sw already patched"); sys.exit(0)
a = '''    e.respondWith(fetch(fresh).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then(m => m || (r.mode === "navigate" ? caches.match("./index.html") : Response.error()))));'''
assert s.count(a) == 1
b = '''    /* v1140 stale-while-revalidate: answer from the device's copy at once (the page, its pictures and models), fetch the server's copy
       in the background for next time. The game's own "Update now" bar opens the page with ?u=<version>, which goes to the server first. */
    const net = () => fetch(fresh).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r.mode === "navigate" ? "./index.html" : r, cp)); } return res; });
    if (r.mode === "navigate" && /[?&]u=/.test(u.search)) { e.respondWith(net().catch(() => caches.match("./index.html").then(m => m || Response.error()))); return; }
    e.respondWith((r.mode === "navigate" ? caches.match("./index.html") : caches.match(r)).then(m => { const p = net(); if (m) { e.waitUntil(p.catch(() => {})); return m; } return p.catch(() => r.mode === "navigate" ? caches.match("./index.html").then(x => x || Response.error()) : Response.error()); }));'''
s = s.replace(a, b)
s = s.replace("The game page is always fetched fresh when online (so updates show up), with the last copy as a fallback offline.", "v1140: the game opens from the device's copy at once and refreshes it in the background; a new version shows on the next open or via Update now.")
open(p, "w").write(s); print("sw patched")
