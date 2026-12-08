"""v1055: resource items can be used past the storage limit (owner: "make it so players can redeem items past their storage
limit"). Crates, Metal/Crystal/Gas Pods and the Complete Supply Pod used to stop at the storage cap and throw the rest away, or
refuse outright when storage was full. Now the whole amount is delivered. Production still stops at the cap as before (it never
takes stock away), so the extra simply waits in storage until it's spent."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1055;", s); assert k == 1
rep("function podAdd(r, a) { let cap = Infinity; try { cap = caps()[r]; } catch (e) {} const room = Math.max(0, cap - (S.res[r] || 0)), g = Math.min(a, room); S.res[r] = (S.res[r] || 0) + g; return g; }",
    "function podAdd(r, a) { const g = Math.max(0, Math.round(a) || 0); S.res[r] = (S.res[r] || 0) + g; return g; } /* v1055 items deliver everything, even past the storage limit */")
rep("for your homeworld, up to its storage limit.`", "for your homeworld, even past its storage limit.`")
rep('"24 hours of metal, crystal and gas production at once, up to your storage limits."', '"24 hours of metal, crystal and gas production at once, even past your storage limits."')
rep('return full ? "Supply pod unpacked. Some storage is now full: what didn\'t fit was lost." : "Complete supply pod unpacked."',
    'return full ? "Complete supply pod unpacked. Some storage is over its limit: production pauses there until you spend it." : "Complete supply pod unpacked."')
rep("if (g < a) full = 1; } if (got <= 0)", "const cp = caps(); if (S.res[r] > cp[r]) full = 1; } if (got <= 0)")
rep("return got < want ? `${fmt(got)} ${what} delivered. Storage is now full: the rest didn't fit.` : null; }",
    "if (got >= want) { const r = { metal: \"m\", crystal: \"c\", gas: \"g\" }[what]; try { if (r && S.res[r] > caps()[r]) return `${fmt(got)} ${what} delivered. Your ${what} storage is over its limit, so production pauses there until you spend some.`; } catch (e) {} } return null; }")
open(p, "w", encoding="utf-8").write(s)
