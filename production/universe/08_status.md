# Status register (2026-12-26)
Scale: Not inspected, Audited, Story approved, In production, Rendered, Awaiting review, Revision required, Final approved.

| Item | Status |
|---|---|
| Season 1 recap "Omens", 1:52, wide and phone | Awaiting review |
| Season 2 trailer "The Signal", 1:37, wide and phone | Awaiting review |
| Chapter 1 remaster "The Wall Breaks", 3:02, wide and phone | Awaiting review |
| Chapters 0 and 2 to 10 | Audited: Revision required |
| Ten event films, Film 01, Breaking of the Chains, announcement trailer | Audited |
| Super boss and season films inside the game | Audited from data; not exported |
| Bridge scenes B2 to B5 | Audited; no film |
| Bridge scenes B6 to B9 | waiting for the owner's decision |
| Season 3 trailer and Season 2 recap | not started; needed by 1 March 2027 |

## Checks made on the two new films
Every shot looked at in contact sheets, selected frames at full size; all four files machine-checked: the only still or black stretches are the title cards and fades, and there are no silences; every spoken line at least 8.7 dB above the music in the speech range; loudness -15 and -13.6 LUFS, peaks at or below -1.0 dB. **Not done:** nobody has listened to them by ear yet.

## Chapter 1 remaster
Existing recorded voices only, new pictures and original synthesised score, no credits. It has the "held" ending, as the old film did; the "cracked" ending (voices w_crack, w_cl1) is not made. The old film is untouched. The game still shows the old one. Checked: contact sheets, only black/still part is the end title card, no silences, every line at least 6.8 dB above the music in the speech range, -14.6 LUFS, peak -1.1 dB. Not listened to by ear.
The Leviathan is the game's own model, unrolled along its spine (`rig.py`, `rig2.py`, `rig3.py`, `proj.py`) so it can swim.

## Rebuild
`tools/film/universe/`: `masks.py`, `shoot.py`, `edit.py`, `score.py`, `cut.py`; stage in `stage.html`, shots in `shots.js`, Chapter 1 shots in `c1.js`. `shoot.py` skips frames that exist: move a shot's folder aside to render it again. `PART=0,1` (then 1,2 and 2,3) makes `cut.py` cut a third of the film, so thirds can run together.
Continue with: chapter 2 in this style.
