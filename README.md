[![make.fun · the-hundred-play-pitch-jam](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/Hendr1010/hundred-play-pitch-entry/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/Hendr1010/hundred-play-pitch-entry/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

# CHECK-IN, 1962

An entry for [make.fun](https://make.fun)'s "The Hundred-Play Pitch Jam" bounty: one
four-line pitch for an original, replayable game idea.

## The pitch

> Name: CHECK-IN, 1962
> Hook: You are the night auditor of a hotel where every guest checks in from a different year.
> Core loop: In your first thirty seconds the bell rings, a guest from 1962 asks for a room that does not exist yet, and you choose which key to hand them.
> Why replay: Every night brings a new guest, a new year and a new impossible request, and every key left behind when you send a guest to the wrong year unlocks a floor that should not exist.

458 characters, 89 words, exactly four lines — inside both caps (120 words / 800 characters).

Why this pitch: the replayability is mechanical, not promised. What changes each run
is named (a new guest, a new year, a new impossible request), and what pulls the
player back is specific too (keys left behind unlock a floor that should not exist).
Sending a guest to the wrong year is both the cost of a mistake and the engine of
progress. The whole game fits on one hotel desk: a bell, a guest, a key.

## How it works

`main.ts` (Node, stdlib only) verifies the pitch against the bounty gate (UTF-8,
1–800 characters, at most 120 words, exactly four labelled lines, hook is one
sentence) and against the design (Why replay names what changes and what draws the
player back, no generic genre label, Core loop shows the first thirty seconds),
writes it to `/output/entry.txt`, then re-reads the file and re-verifies what was
actually written.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
