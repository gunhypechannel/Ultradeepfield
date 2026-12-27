#!/bin/bash
# Release wip to main: bash tools/qa/release.sh <GAME_V>. Needs a clone of the repo at /tmp/udfmain (git clone https://github.com/gunhypechannel/Ultradeepfield /tmp/udfmain).
set -e
Q=$(cd "$(dirname "$0")" && pwd)
unset GIT_INDEX_FILE
M=/tmp/udfmain; [ -d "$M" ] || M=/c/tmp/udfmain   # this PC: Git Bash has its own /tmp
[ -d "$M/.git" ] || { echo "no release clone at $M"; exit 1; }
cd "$M"; [ "$(git branch --show-current)" = main ] || { echo "release clone is not on main"; exit 1; }
git fetch -q; git reset -q --hard origin/main
git merge -q --no-edit origin/wip-v884-harvest || { git checkout --theirs docs/index.html; git add docs/index.html; git commit -qm "merge wip" ; }
python3 tools/film/fastbuild.py > /tmp/udf_build.txt || { cat /tmp/udf_build.txt; exit 1; }; cat /tmp/udf_build.txt; grep -q "scripts ok 8" /tmp/udf_build.txt   # same bytes as rebuild.sh, in ~90 s
grep -c "GAME_V = $1" docs/index.html
o=$(grep -o "udf-v[0-9]*" docs/sw.js | head -1 | sed 's/udf-v//'); n=$((o+1)); sed -i "s/udf-v$o/udf-v$n/g" docs/sw.js
python3 "$Q/swpatch.py" docs/sw.js
sed -i "s/\"v\": [0-9]*/\"v\": $1/" docs/version.json; cat docs/version.json
git add -A docs tools && git commit -qm "Release v$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && git push -q origin HEAD:main && echo "RELEASED v$1 sw udf-v$n"
