#!/bin/bash
# capall.sh W H DPR MOB suffix
D=$(dirname $(readlink -f $0)); cd $D; S=$5
W(){ curl -s "http://127.0.0.1:9100/wait?ms=$1" >/dev/null; }
SKIP='(()=>{ const b=[...document.querySelectorAll("button")].find(b=>/^Skip/.test(b.textContent.trim())); b&&b.click(); return !!b })()'
./boot.sh $1 $2 $3 $4
echo '(()=>{store.dirty=1; flush(); return 1})()' | ./e.sh; echo
curl -s -X POST --data-binary "async () => { location.reload(); }" http://127.0.0.1:9100/raw; sleep 14
echo 'holBase=()=>"none"; 1' | ./e.sh; echo
./e.sh < clean2.js; echo; W 50000
echo "$SKIP" | ./e.sh; W 4000; ./e.sh < clean2.js; ./e.sh < tidy.js; W 3000
echo "$SKIP" | ./e.sh; W 3000
W 15000; echo "$SKIP" | ./e.sh; W 4000; echo "$SKIP" | ./e.sh; W 2000; ./e.sh < tidy.js
echo 'document.getElementById("app").classList.remove("hudidle"); 1' | ./sh.sh base_$S 2500
echo "$SKIP" | ./e.sh; echo 'ACT.events(); 1' | ./sh.sh events_$S 5000
echo 'closeSheet(); G.owner=true; playBattle(duelBattle()); 1' | ./sh.sh battle_$S 75000
echo 'try{ACT.bclose()}catch(e){}; crcLabFight("bcc"); 1' | ./sh.sh boss_$S 45000
echo 'try{ACT.bclose()}catch(e){}; ACT.nav({v:"base"}); 1' | ./e.sh; W 6000; echo "$SKIP" | ./e.sh; W 3000
echo '(()=>{ closeSheet(); G.storyBusy=0; omRecap(2); return 1})()' | ./sh.sh omen_$S 9000
echo "$SKIP" | ./e.sh; W 3000
echo 'closeSheet(); setTimeout(()=>ACT.lkOpen(),800); 1' | ./sh.sh lk_$S 12000
echo '(()=>{ const b=[...document.querySelectorAll(".sheet button")].find(b=>/^\s*\S*\s*SHIP\s*$/i.test(b.textContent)); b&&b.click(); return !!b})()' | ./sh.sh fs_$S 15000
echo '(()=>{ closeSheet(); document.getElementById("adv")?.remove(); advLines=[]; G.advBig=1; G.holoSaid={}; say(["Season of Omens is under way, Commander. Every fight counts."]); return 1})()' | ./e.sh; W 5000
echo '(()=>{ document.querySelectorAll("#adv .advskip,#adv [data-act=advSkip]:not(.advscrim)").forEach(e=>e.style.visibility="hidden"); document.getElementById("app").classList.remove("hudidle"); return 1})()' | ./sh.sh adv_$S 1500
curl -s http://127.0.0.1:9100/errs; echo DONE $S
