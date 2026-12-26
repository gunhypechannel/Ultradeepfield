#!/bin/bash
D=$(dirname $(readlink -f $0)); cd $D
./boot.sh $1 $2 $3 $4 >/dev/null; ./e.sh < cols.js >/dev/null; ./e.sh < tidy.js >/dev/null
SK='(()=>{ const b=[...document.querySelectorAll("button")].find(b=>/^Skip/.test(b.textContent.trim())); b&&b.click(); return !!b })()'
echo "$SK" | ./e.sh >/dev/null; sleep 3; echo "$SK" | ./e.sh >/dev/null
echo 'closeSheet(); document.getElementById("adv")?.remove(); openSheet({type:"planets"}); GAME_V' | ./e.sh
