#!/bin/bash
# Rebuild every sculpted Choir hull into docs/art/hc/m/ : hc_build_all.sh <workdir>   (v886)
set -e; W=${1:-/tmp/hcsculpt}; T=$(cd "$(dirname "$0")"; pwd); D=$T/../../docs/art/hc/m; mkdir -p $W $D; cd $T
for p in "seek hcseek 24000 .03 .015" "reav hcreav 32000 .03 .015" "lanc hclanc 30000 .03 .015" "harv hcharv 36000 .03 .015" "cant hccantor 36000 .03 .015" "eat hceater 45000 .04 .03" "spire hcspire 40000 .035 .02" "weave hcweave 20000 .022 .012" "ark hcark 36000 .035 .015" "fs hcfs 45000 .04 .03" "sov hcsov 45000 .04 .03" "gate hcgate 36000 .07 .04" "nb nullbreaker 48000 .033 .045"; do
  set -- $p; python3 hc_$1.py $W/$2 $4; node pack.js $W/$2 $3 $D/$2.bin $5; node pack.js $W/$2_g 5000 $D/$2_g.bin $5; done
