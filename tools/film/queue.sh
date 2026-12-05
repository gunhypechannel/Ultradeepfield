#!/bin/bash
# the overnight render queue; safe to re-run: finished items are skipped
cd /tmp/op; O=/mnt/user-data/outputs; mkdir -p "$O/films" "$O/weekly"
run(){ name=$1; js=$2; dst=$3; mode=$4; [ -s "$dst" ] && return; [ "$mode" = weeks ] && [ -s "${dst/\{w\}/9}" ] && return
  rm -rf /tmp/op/q_$name; FILMJS="$js" PORT=$5 python3 cap3.py /tmp/op/q_$name 13000 > q_$name.log 2>&1 && CD=/tmp/op/q_$name OUT=/tmp/op/q_$name/raw.mp4 python3 mux3.py >> q_$name.log 2>&1 && python3 fin.py /tmp/op/q_$name/raw.mp4 /tmp/op/q_$name "$dst" $mode >> q_$name.log 2>&1; echo "$name $(tail -1 q_$name.log)" >> queue.log; rm -rf /tmp/op/q_$name/f; }
run pm "ACT.filmLab({k:'pm'})" "$O/films/Proto-Molecule - The Birth of a New Era.mp4" film 8900
names=("The Wall Breaks" "The Count Speeds Up" "The Five Seals" "The Cult" "The Vault Seal" "The Door" "Echoes of Every Eclipse" "What Failure Looks Like" "The Last Gate" "The Gaze")
for c in 0 1 2 3 4 5 6 7 8 9; do run ch$c "ACT.fmChLab({k:'$c:held'})" "$O/films/Chapter $((c+1)) - ${names[$c]}.mp4" film $((8901+c)); done
for c in 0 1 2 3 4 5 6 7 8 9; do run wk$c "ACT.fmWkLab({k:$c})" "$O/weekly/Chapter $((c+1)) Week {w}.mp4" weeks $((8921+c)); done
echo ALLDONE >> queue.log
