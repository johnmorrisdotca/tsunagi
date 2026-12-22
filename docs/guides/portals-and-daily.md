---
title: Portals and the level of the day
section: explanation
order: 23
description: The second set of levels, and how today's level is chosen.
---

## Portals and the level of the day

```ts
import { loadTsunagiLevels, openTsunagiLevels, TSUNAGI_LEVEL_COUNTS } from "@johnmorrisdotca/tsunagi/levels";

const sevens = await loadTsunagiLevels(7);       // 256 levels, easiest first; only 7×7 is fetched
openTsunagiLevels(7, new Set([1, 2, 3]));         // 16: the first block of sixteen is open from the start
const portals = await loadTsunagiLevels(7, "portals");   // the 32 levels with portals at 7×7
```

Every level was made once by a script and is proved again on every build: it has exactly one answer, the one stored. Levels come in blocks of sixteen, each block no easier on average than the one before, and a block opens once every level of the one before is solved. `TSUNAGI_MARKS` (`@johnmorrisdotca/tsunagi/marks`) rates every level 1 to 5. How they are made and proved is in [docs/MAKING-LEVELS.md](../MAKING-LEVELS.md).

### Levels with portals

A portal is two rings inside the board: a line that goes into one comes out of the other, going the same way on, and both rings are cells it fills. A second set of levels is made of boards with them: 32 a size at 5×5 to 10×10, 12×12 and 15×15, in two blocks of sixteen, opened a block at a time like the others and numbered from 1 in their own set. A record that keeps a level by one number keeps a portal level as `levelSeed("portals", n)`. How a portal is written in a layout code, the rules `checkTsunagiAnswer` holds it to, and the layouts that are refused are in [docs/PORTALS.md](../PORTALS.md).

### The level of the day

```ts
import { dailyTsunagiLevel, tsunagiDay } from "@johnmorrisdotca/tsunagi";

dailyTsunagiLevel(7, new Date());      // a level number, 1 to 256: today's at 7×7
dailyTsunagiLevel(7, "2026-10-01");    // the same level for that day, from its text
tsunagiDay(new Date());                // "2026-10-01": the day, counted in UTC
```

The levels are fixed, so the level of the day needs no seed and no server: it is a pure function of the date and the size, the same for everybody on every machine, which is what lets two people compare a time on it. A day is counted in UTC, so it turns over at the same moment worldwide. Each size has a level of its own, and every level of a size comes up once before any comes up again (the size's count of levels, in days). It ignores which blocks a player has opened: today's level is open to everybody. The demo's **Today** button opens it.
