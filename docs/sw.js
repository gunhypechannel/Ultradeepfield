/* Ultra Deep Field service worker: lets phones install the game and opens it fast.
   v1140: the game opens from the device's copy at once and refreshes it in the background; a new version shows on the next open or via Update now.
   Galaxy data never goes through here: Firebase handles that itself. */
const CACHE = "udf-v1048";
const LIBS = "udf-libs"; // v530 the 3D engine and fonts: kept across updates, so an update never downloads them again
const MODELS = "udf-models"; // v356 3D models: fingerprinted file names, kept across updates
const PICS = "udf-pics"; // v1340 pictures: kept across updates (each one is checked against the server again after an update)
const isPic = p => /\.(webp|png|jpg)$/.test(p) && !/\/icons\//.test(p);
const wait = ms => new Promise(f => setTimeout(f, ms));
/* v1340 a dropped connection or a busy server: two more tries before giving up */
async function again(q) { for (let i = 0; ; i++) { try { const res = await fetch(q.clone()); if (res.ok || i > 1 || !(res.status === 429 || res.status >= 500)) return res; } catch (e) { if (i > 1) throw e; } await wait(i ? 1500 : 500); } }
const seen = new Set();
const SHELL = ["./", "./index.html", "./udf-firebase.js", "./firebase-config.js", "./udf-supabase.js", "./udf-install.js", "./art/login.webp", "./supabase-config.js", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
async function keepPics() { const to = await caches.open(PICS); for (const k of await caches.keys()) { if (!/^udf-v\d+$/.test(k) || k === CACHE) continue; const c = await caches.open(k); for (const q of await c.keys()) try { if (!isPic(new URL(q.url).pathname) || await to.match(q)) continue; const m = await c.match(q); if (m) await to.put(q, m); } catch (e) {} } }
self.addEventListener("activate", e => { e.waitUntil(keepPics().catch(() => {}).then(() => caches.keys()).then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== MODELS && k !== LIBS && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const same = u.origin === location.origin;
  /* v284: music and video go straight to the network. Rebuilding one of these requests below removed its Range header, so every seek downloaded the whole file,
     Safari can refuse media served that way, and a failed download came back as the game's HTML page. */
  if (same && (r.headers.has("range") || r.destination === "audio" || r.destination === "video" || /\.(mp3|mp4)$/.test(u.pathname))) return;
  const lib = /^(fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|www\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname) && !/firestore|identitytoolkit|securetoken/.test(u.href);
  if (same && /\/models\/.+\.glb$/.test(u.pathname)) { // v356 cache-first: a model file only changes with its fingerprint
    e.respondWith(caches.open(MODELS).then(c => c.match(r).then(m => m || (/^\/udf-media\/models\//.test(u.pathname) ? c.match(new URL(u.pathname.replace("/udf-media/", "./") + u.search, self.registration.scope).href) : null)).then(m => m || fetch(r).then(res => { /* v1338 */ if (res.ok) { c.put(r, res.clone()); c.keys().then(ks => { const name = u.pathname.split("/").pop(), sub = u.pathname.includes("/m/"); ks.filter(q => { const qu = new URL(q.url); return qu.pathname.split("/").pop() === name && qu.pathname.includes("/m/") === sub && qu.search !== u.search; }).forEach(q => c.delete(q)); }); } return res; })))); return; }
  if (same && r.mode !== "navigate" && isPic(u.pathname)) { // v1340 the device's copy at once; checked against the server once per run
    u.searchParams.delete("rt"); const key = u.href, get = () => again(new Request(key, { cache: "no-cache", credentials: "same-origin" })).then(res => { if (res.ok) { const cp = res.clone(); caches.open(PICS).then(c => c.put(key, cp)).catch(() => {}); } return res; });
    e.respondWith(caches.match(key).catch(() => null).then(m => { if (!m) return get().catch(() => Response.error()); if (!seen.has(key)) { seen.add(key); e.waitUntil(get().catch(() => {})); } return m; })); return; }
  if (same && !u.pathname.startsWith("/__/")) {
    // network first for our own files, so a new version of the game shows up on the next open
    /* v220: ask the server every time (a quick "has it changed?" check), never the browser's own 10-minute copy, so a new
       version shows up on the very next open. version.json is never cached at all. */
    const fresh = u.pathname.endsWith("/version.json") ? new Request(r, { cache: "no-store" }) : r.mode === "navigate" ? new Request(r.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(r, { cache: "no-cache" });
    if (u.pathname.endsWith("/version.json")) { e.respondWith(fetch(fresh)); return; }
    /* v1140 stale-while-revalidate: answer from the device's copy at once (the page, its pictures and models), fetch the server's copy
       in the background for next time. The game's own "Update now" bar opens the page with ?u=<version>, which goes to the server first. */
    const net = () => fetch(fresh).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r.mode === "navigate" ? "./index.html" : r, cp)); } return res; });
    if (r.mode === "navigate" && /[?&]u=/.test(u.search)) { e.respondWith(net().catch(() => caches.match("./index.html").then(m => m || Response.error()))); return; }
    e.respondWith((r.mode === "navigate" ? caches.match("./index.html") : caches.match(r)).then(m => { const p = net(); if (m) { e.waitUntil(p.catch(() => {})); return m; } return p.catch(() => r.mode === "navigate" ? caches.match("./index.html").then(x => x || Response.error()) : Response.error()); }));
  } else if (lib) {
    // fonts, 3D engine and Firebase libraries rarely change: cache first
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === "opaque") { const cp = res.clone(); caches.open(LIBS).then(c => c.put(r, cp)); } return res; })));
  }
});

/* v541 push notifications: show what the server sends, and open (or focus) the game when one is tapped */
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (er) { d = { title: "Ultra Deep Field", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Ultra Deep Field", { body: d.body || "", tag: d.tag || "udf", renotify: !!(d.tag && d.tag.indexOf("atk") === 0), icon: "./icons/icon-192.png", badge: "./icons/icon-192.png", data: { url: d.url || "./" } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close(); const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => { for (const c of cs) if ("focus" in c) return c.focus(); return self.clients.openWindow ? self.clients.openWindow(url) : null; }));
});
