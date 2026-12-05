cd /tmp/op; O=/mnt/user-data/outputs/films
names=("The Wall Breaks" "The Count Speeds Up" "The Five Seals" "The Cult" "The Vault Seal" "The Door" "Echoes of Every Eclipse" "What Failure Looks Like" "The Last Gate" "The Gaze")
python3 remix.py q_pm && python3 fin.py q_pm/raw2.mp4 q_pm "$O/Proto-Molecule - The Birth of a New Era.mp4.tmp.mp4" film && mv "$O/Proto-Molecule - The Birth of a New Era.mp4.tmp.mp4" "$O/Proto-Molecule - The Birth of a New Era.mp4" && echo pm >> remix.log
for c in 0 1 2 3 4 5 6 7 8 9; do d="$O/Chapter $((c+1)) - ${names[$c]}.mp4"; python3 remix.py q_ch$c && python3 fin.py q_ch$c/raw2.mp4 q_ch$c "$d.tmp.mp4" film && mv "$d.tmp.mp4" "$d" && echo ch$c >> remix.log; done
echo DONE >> remix.log
