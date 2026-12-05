#!/bin/bash
# Rebuild the wip game from main's v1023 build plus the wip patches (p1024..p1030), and write docs/test2.html (same page with
# window.__E = eval exposed) for the headless film/probe scripts. Base = docs/index.html on origin/main (Release v1023, commit 8d26fd2b).
cd "$(dirname "$0")/../.." && git show 8d26fd2b:docs/index.html > docs/index.html && for n in 1024 1025 1026 1027 1028 1029 1030 1031; do python3 tools/patches/p${n}_wire.py docs/index.html >/dev/null; done && python3 - <<'P'
s=open('docs/index.html').read(); a='function pnFight(x, f) {'
open('docs/test2.html','w').write(s.replace(a,'window.__E = c => eval(c);\n'+a,1))
P
node -e "const s=require('fs').readFileSync('docs/index.html','utf8');const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];let ok=0;for(const x of m){try{new Function(x[1]);ok++}catch(e){console.log(e.message)}}console.log('scripts ok',ok)"
