#!/bin/bash
# Rebuild every Firstborn Titan puppet into docs/art/pn/p/ (v936): pup_build_all.sh [workdir]
set -e; W=${1:-/tmp/pup}; T=$(cd "$(dirname "$0")"; pwd); D=$T/../../docs/art/pn/p; mkdir -p $W $D; cd $T
for r in ves qtz_r qtz_f sol nex xer tha aur aurs shv_r shv_f ifx_r ifx_f niv_d niv_a vor_d vor_a; do python3 pn_puppet.py $r $W/$r $D/$r.pup | tail -1; done
