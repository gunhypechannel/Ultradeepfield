"""Same result as tools/film/rebuild.sh, in one process with docs/index.html held in memory.
Usage (from the repo root): python3 fastbuild.py [out_dir]   default out_dir = docs. WIRES env overrides the list, as in rebuild.sh."""
import io, os, re, runpy, subprocess, sys, time, contextlib
t0 = time.time(); out = sys.argv[1] if len(sys.argv) > 1 else "docs"
line = open("tools/film/rebuild.sh", encoding="utf-8").read()
wires = (os.environ.get("WIRES") or re.search(r"\$\{WIRES:-([^}]*)\}", line).group(1)).split()
mem = {"s": subprocess.run(["git", "show", "c94c2caf:docs/index.html"], stdout=subprocess.PIPE, check=True).stdout.decode("utf-8")}
IDX = os.path.normcase(os.path.abspath("docs/index.html")); real = io.open
class W(io.StringIO):
    def close(self):
        if not self.closed: mem["s"] = self.getvalue()
        super().close()
    def __del__(self): self.close()
def vopen(file, mode="r", *a, **k):
    if isinstance(file, (str, os.PathLike)) and os.path.normcase(os.path.abspath(file)) == IDX:
        if mode in ("r", "rt"): return io.StringIO(mem["s"])
        if mode in ("w", "wt"): return W(newline="")
        raise SystemExit("unexpected mode on index.html: " + mode)
    return real(file, mode, *a, **k)
import builtins; builtins.open = io.open = vopen
SNAP = os.environ.get("SNAP", "").split()   # SNAP="1323 1327" also writes the build as it stood after those patches to <out>/v<N>
def put(d):
    s = mem["s"]; a = "function pnFight(x, f) {"; os.makedirs(d, exist_ok=True)
    for name, txt in (("index.html", s), ("test2.html", s.replace(a, "window.__E = c => eval(c);\n" + a, 1))):
        with real(os.path.join(d, name), "w", encoding="utf-8", newline="\n") as f: f.write(txt)
rp = subprocess.Popen
class P(rp):   # patches that start a helper script: give it the real file, then read back what it wrote
    def __init__(self, *x, **k):
        real(IDX, "w", encoding="utf-8", newline="\n").write(mem["s"]); super().__init__(*x, **k)
    def wait(self, *x, **k):
        r = super().wait(*x, **k); mem["s"] = real(IDX, encoding="utf-8").read(); return r
subprocess.Popen = P
for n in wires:
    f = f"tools/patches/p{n}_wire.py"; sys.argv = [f, "docs/index.html"]; sys.path.insert(0, os.path.dirname(f))
    try:
        with contextlib.redirect_stdout(io.StringIO()): runpy.run_path(f, run_name="__main__")
    except SystemExit as e:
        if e.code not in (None, 0): print(f"WIRE p{n} FAILED", e.code); sys.exit(1)
    except BaseException as e:
        print(f"WIRE p{n} FAILED {type(e).__name__}: {str(e)[:300]}"); sys.exit(1)
    finally: sys.path.pop(0)
    if n in SNAP: put(os.path.join(out, "v" + n))
builtins.open = io.open = real; subprocess.Popen = rp; put(out)
subprocess.run(["node", "-e", r"const s=require('fs').readFileSync(process.argv[1],'utf8');const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];let ok=0;for(const x of m){try{new Function(x[1]);ok++}catch(e){console.log(e.message)}}console.log('scripts ok',ok)", os.path.join(out, "index.html")])
print(len(wires), "wires", round(time.time() - t0, 1), "s")
