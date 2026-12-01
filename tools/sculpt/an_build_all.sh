#!/bin/bash
# Rebuild every sculpted Anima unit into docs/art/an/m/ : an_build_all.sh <workdir>   (v929)
set -e; W=${1:-/tmp/ansculpt}; T=$(cd "$(dirname "$0")"; pwd); D=$T/../../docs/art/an/m; mkdir -p $W $D; cd $T
for p in "an_exec.py anexec" "an_sent.py ansent" "an_wyrm.py anwyrm" "an_frac.py anfrac" "an_ships.py anccrui cruiser" "an_ships.py ancfrig frigate" "an_ships.py ancdrea dreadnought" "an_ships.py ancdest destroyer" "an_ships.py ancdest_w destroyer_w" "an_ships.py ancdrea_w dreadnought_w" "an_ships.py anccarr carrier" "an_places.py anport portal" "an_places.py anobs obs" "an_places.py ananc anchor" "an_places.py andcor core"; do
  set -- $p; python3 $1 $W/$2 .04 $3 >/dev/null; node pack.js $W/$2 30000 $D/$2.bin .04 >/dev/null; [ -d $W/$2_g ] && node pack.js $W/$2_g 4000 $D/$2_g.bin .04 >/dev/null; echo $2; done
