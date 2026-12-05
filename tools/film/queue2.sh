#!/bin/bash
# the season films (v1031); same pipeline as queue.sh, finished films are skipped
cd /tmp/op; O=/mnt/user-data/outputs; mkdir -p "$O/films"
run(){ name=$1; js=$2; dst=$3; [ -s "$dst" ] && return; rm -rf /tmp/op/q_$name; FILMJS="$js" PORT=$4 python3 cap3.py /tmp/op/q_$name 13000 > q_$name.log 2>&1 && CD=/tmp/op/q_$name OUT=/tmp/op/q_$name/raw.mp4 python3 mux3.py >> q_$name.log 2>&1 && python3 fin.py /tmp/op/q_$name/raw.mp4 /tmp/op/q_$name "$dst" film >> q_$name.log 2>&1; echo "$name $(tail -1 q_$name.log)" >> queue2.log; rm -rf /tmp/op/q_$name/f; }
p=8950
for c in 100 101 102 14 22 23 24 25 26; do
  case $c in 100) n="Prologue 1 - Omens";; 101) n="Prologue 3 - The Countdown";; 102) n="Prologue 2 - The Signal";; 14) n="The Hollow Choir - The Stars Go Out";; 22) n="Pantheon 1 - The Firstborn Wake";; 23) n="Pantheon 2 - Aurelion";; 24) n="Pantheon 3 - Shivara";; 25) n="Pantheon 4 - Quetzalcoatl";; 26) n="Pantheon 5 - Judgment of the Firstborn";; esac
  run sea$c "ACT.fmSeaLab({k:'$c:won'})" "$O/films/$n.mp4" $p; p=$((p+1)); done
run anima "ACT.fmAnLab()" "$O/films/The Neverending Punishment - Anima.mp4" $p
for k in vae aex khz med; do case $k in vae) n="Super Boss - Vaelthar";; aex) n="Super Boss - Aexion";; khz) n="Super Boss - Khezaroth";; med) n="Super Boss - Medusara";; esac; p=$((p+1)); run sb$k "ACT.fmSbLab({k:'$k'})" "$O/films/$n.mp4" $p; done
echo ALLDONE >> queue2.log
