# The Fridge Texts at 3AM — entry

[![bounty](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/aditisstillalive/mkfn-fridge_texts/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/aditisstillalive/mkfn-fridge_texts/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

`main.ts` holds eight drafted fridge texts, one angle each, checks each against the
gate (1–160 chars) and the 3am stamp, and writes the pick to `/output/entry.txt`.

    node main.ts                                   # writes /output/entry.txt
    OUTPUT_DIR=out FRIDGE_REPORT=1 node main.ts    # local run, lists every draft

MIT licensed.
