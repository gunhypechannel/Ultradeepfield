# v1140 open from the device's copy straight away; refresh in the background. Idempotent.
import sys
p = sys.argv[1]; s = open(p).read()
# v1338 models moved to the media site: a model already saved on the device under the old address is used, not downloaded again
if "v1338" not in s:
    x = "c.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { c.put(r, res.clone()); c.keys()"; assert s.count(x) == 1
    s = s.replace(x, "c.match(r).then(m => m || (/^\\/udf-media\\/models\\//.test(u.pathname) ? c.match(new URL(u.pathname.replace(\"/udf-media/\", \"./\") + u.search, self.registration.scope).href) : null)).then(m => m || fetch(r).then(res => { /* v1338 */ if (res.ok) { c.put(r, res.clone()); c.keys()")
    open(p, "w").write(s); print("sw v1338 patched")
# v1340 pictures are kept across updates and asked for again when a download fails
if "v1340" not in s:
    def one(a, b2):
        global s
        assert s.count(a) == 1, a[:60]; s = s.replace(a, b2)
    one('const SHELL = [', """const PICS = "udf-pics"; // v1340 pictures: kept across updates (each one is checked against the server again after an update)
const isPic = p => /\\.(webp|png|jpg)$/.test(p) && !/\\/icons\\//.test(p);
const wait = ms => new Promise(f => setTimeout(f, ms));
/* v1340 a dropped connection or a busy server: two more tries before giving up */
async function again(q) { for (let i = 0; ; i++) { try { const res = await fetch(q.clone()); if (res.ok || i > 1 || !(res.status === 429 || res.status >= 500)) return res; } catch (e) { if (i > 1) throw e; } await wait(i ? 1500 : 500); } }
const seen = new Set();
const SHELL = [""")
    one('self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(', """async function keepPics() { const to = await caches.open(PICS); for (const k of await caches.keys()) { if (!/^udf-v\\d+$/.test(k) || k === CACHE) continue; const c = await caches.open(k); for (const q of await c.keys()) try { if (!isPic(new URL(q.url).pathname) || await to.match(q)) continue; const m = await c.match(q); if (m) await to.put(q, m); } catch (e) {} } }
self.addEventListener("activate", e => { e.waitUntil(keepPics().catch(() => {}).then(() => caches.keys()).then(""")
    one('k !== CACHE && k !== MODELS && k !== LIBS', 'k !== CACHE && k !== MODELS && k !== LIBS && k !== PICS')
    one('  if (same && !u.pathname.startsWith("/__/")) {', """  if (same && r.mode !== "navigate" && isPic(u.pathname)) { // v1340 the device's copy at once; checked against the server once per run
    u.searchParams.delete("rt"); const key = u.href, get = () => again(new Request(key, { cache: "no-cache", credentials: "same-origin" })).then(res => { if (res.ok) { const cp = res.clone(); caches.open(PICS).then(c => c.put(key, cp)).catch(() => {}); } return res; });
    e.respondWith(caches.match(key).catch(() => null).then(m => { if (!m) return get().catch(() => Response.error()); if (!seen.has(key)) { seen.add(key); e.waitUntil(get().catch(() => {})); } return m; })); return; }
  if (same && !u.pathname.startsWith("/__/")) {""")
    open(p, "w").write(s); print("sw v1340 patched")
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
