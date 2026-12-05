# The Lost Chronicles: what has actually happened in the game

Investigation date: 2026-12-05. Source: the live build (v1030). Its data tables, Archive records and design notes were dumped to `production/_canon/`. Every date below was computed by the game's own clock functions on this server.

## The server's clock

* The server was launched on 2026-11-09. It is now **Season 1 (season index 0), the Season of Omens**.
* The year starts with a **three-season prologue**. Player-visible seasons, in order:
  1. **Season of Omens** (now)
  2. **Season of the Signal**
  3. **Season of the Countdown**

  The Ten Seals begin after the prologue. The last Omen finale, The Count Breaks, has the Advisor say: *"Season three, Commander. The Ten Seals begin."*
* Event switches currently on for players (`version.json` → `f`): `cnt` (the Continuum) and `aet` (the Aetherion). **Anima (`an`), the Hollow Choir (`hc`) and the Firstborn Pantheon (`pn`) are switched off for players.** Only the owner can preview them.

## When each story reaches players on this server

| Story | First run on this server | Players have seen | Status of the lines in the code |
|---|---|---|---|
| Omen finale 1, *The Shadow at the Wall* (`om1`) | 2026-12-02 | **Yes, it has run** | voiced |
| Omen finale 3, *Crossed Signals* (`om3`, the Signal's finale) | 2027-01-27 | not yet | voiced |
| Omen finale 2, *The Count Breaks* (`om2`, the prologue's last finale) | 2027-03-24 | not yet | voiced |
| Super bosses (Vaelthar, Aexion, Khezaroth, Medusara) | Wednesday rotation, from 2027-05-05 | not yet (only as Omens 9–12 in Season 3) | voiced |
| The Hollow Choir | 2028-12-04 | not yet (switched off) | arc lines voiced; event lines marked "drafts awaiting the owner's approval" (v884, v887) |
| The Neverending Punishment (Anima) | 2031-04-21 | not yet (switched off) | marked "drafts for the owner's approval" (v898); 8 weekly Advisor lines voiced |
| The Firstborn Pantheon | 2032-12-27 | not yet (switched off) | arc lines voiced |
| The Eclipse / the Judge's verdict | end of each year | not yet | voiced |
| The Great Stars | always on | yes (the twelve stars, their lines, the Starlanes) | voiced |

**What this means for the films.**
* Apart from the first Omen finale and the Great Stars, every story in this brief is in this server's future.
* Films about Anima, the Choir and the Pantheon cannot be "what happened". They are either **trailers or prophecies** (shown before the season), or **Chronicles** (unlocked after the season, in the edition this server lived: held, partial or lost).
* The chapter films already work the Chronicle way: they unlock when the story ends, in this server's edition.
* **Decision needed from the owner:** which of the two these films are. My recommendation is Chronicles with every edition built, exactly like the chapter films, plus a short spoiler-free teaser for each.

## The correct order of the Omen finales

The order follows the game's clock, not the internal key numbers:
1. `om1` *The Shadow at the Wall*
2. `om3` *Crossed Signals*
3. `om2` *The Count Breaks*

**Correction needed in my v1031 placeholder films (wip):** they put the Countdown before the Signal. The game's prologue is Omens → Signal → Countdown (`PRO_COS = [10, 13, 11]`).

## The connecting threads already in canon

These are the backbone the films should use, all already in the game:

* **The Signal → the Hollow Choir.**
  * The Signal prologue ends: *"Something is answering it."*
  * The Choir opens: *"The Signal we've been hearing since the first year was never one way. Something answered it. I think it has found us."* (`HC_SAY.intro`)
* **The Omens → the Wardens → the Judge.**
  * Each Omen is one Warden stirring (`OMEN_ARC`: Leviathan, Brood, Kraken, Wyrm, Aexion, Vaelthar, Khezaroth, Medusara, plus the Cube, the seal, the Abyss and the Signal).
  * *"Eight omens, Commander. Eight Wardens stirring. And the giant at the edge of the galaxy watched every one."* (Omen 12)
  * The Judge opens one more eye with every omen (v575 note); his six eyes are open at *The Count Breaks*.
* **The super bosses are Wardens of seals.**
  * Omens 9–12 foreshadow Aexion, Vaelthar, Khezaroth and Medusara.
  * They return as the Wardens of the Ten Seals' later chapters (Aeon Fracture, The Ruin Tide, Trial of the Gate, The Gaze).
* **The Great Stars → the Architects' wall → the Choir's harvest.**
  * The wall was built around the twelve stars (`x_gstars`, `x_wall`).
  * The Choir's Harvesters drink them, and the Star Eater takes one a season.
* **The Judge → the Unmade.**
  * Found Wanting at the Eclipse: *"Something is bleeding through the black hole... the Unmade is closer than ever."*
  * The Unmade stays behind the door; it is never shown.
