#!/bin/bash
# Rebuild every sculpted Firstborn Titan into docs/art/pn/m/ : pn_build_all.sh <workdir>   (v897)
set -e; W=${1:-/tmp/pnsculpt}; T=$(cd "$(dirname "$0")"; pwd); D=$T/../../docs/art/pn/m; mkdir -p $W $D; cd $T
for p in "sol sol" "ves ves" "nex nex" "xer xer 0 .035" "tha tha" "aur aur" "aurs aurs" "shv shv_r r" "shv shv_f f" "qtz qtz_r r" "qtz qtz_f f" "ifx ifx_r r" "ifx ifx_f f" "niv niv_d d .045 .07" "niv niv_a a .045 .07" "vor vor_d d" "vor vor_a a"; do
  set -- $p; python3 pn_$1.py $W/$2 ${4:-.045} ${3:-0}; node pack.js $W/$2 30000 $D/$2.bin ${5:-.04}; node pack.js $W/$2_g 4000 $D/$2_g.bin .04; done
