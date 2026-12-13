"""v1140 faster start: the two big inline scripts (the 3D boss models and the game) move into their own fingerprinted files.
An inline script is compiled from scratch on every open; an external one is kept compiled by the browser (V8 code cache, eagerly for
files the service worker caches), and its download starts early from a preload in <head>. Same code, same order of execution.
Run after the patches; docs/test2.html (the probes' page) keeps the inline copy."""
import re, hashlib, glob, os, sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
d = os.path.dirname(p) or "."
s = open(p, encoding="utf-8").read()
for f in glob.glob(os.path.join(d, "app.*.js")) + glob.glob(os.path.join(d, "boss.*.js")): os.remove(f)
names = []
def take(m):
    body = m.group(1)
    if len(body) < 100000: return m.group(0)
    kind = "app" if '"use strict"' in body[:200] else "boss"
    h = hashlib.sha1(body.encode("utf-8")).hexdigest()[:10]; fn = f"{kind}.{h}.js"
    open(os.path.join(d, fn), "w", encoding="utf-8").write(body); names.append(fn)
    return f'<script src="{fn}" onerror="window.__bootErr&&window.__bootErr(\'The game file {fn} could not be downloaded. Check your connection and try again.\')"></script>'
s2 = re.sub(r"<script>([\s\S]*?)</script>", take, s)
assert len(names) == 2, names
i = s2.find("</head>"); assert 0 < i < 200000
s2 = s2[:i] + "".join(f'<link rel="preload" as="script" href="{n}">' for n in names) + s2[i:]
open(p, "w", encoding="utf-8").write(s2)
print("split", names, len(s2))
