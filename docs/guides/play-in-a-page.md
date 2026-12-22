---
title: Play in a page
section: how-to
order: 22
description: Mount a board with one call or one tag, with its options, events and attributes.
---

## Playing it in a page

```ts no-run
import { mountTsunagi } from "@johnmorrisdotca/tsunagi/play";
import { TSUNAGI_7 } from "@johnmorrisdotca/tsunagi/levels-7";

const [givens, answer] = TSUNAGI_7[11];
const [other, otherAnswer] = TSUNAGI_7[12];
const send = (answer: string, helped: string | null) => fetch("/solves", { method: "POST", body: JSON.stringify({ answer, helped }) });

const board = mountTsunagi(document.getElementById("here")!, {
  size: 7, givens, answer, level: 12,         // a level; `level` shows its difficulty and its place in its block
  marks: "numbers", fill: "lines", colours: "colour-blind", board: "wood",
  cheats: true, explosions: "soft", chips: true,
  onSolve: ({ answer, helped }) => send(answer, helped),   // `answer` is what checkTsunagiAnswer takes
});
board?.undo(); board?.check(); board?.load({ size: 7, givens: other, answer: otherAnswer });
```

It plays the way the site does: press a marble (or the end of a line) and drag to its partner; drag back over a line to shorten it; tap a marble to clear its line; a line dragged into another cuts the other back, and a drag goes through a portal and comes out of the other ring. A big board (10×10 up) is looked at through a box with a zoom and move pad. Under the board are **Undo**, **Restart**, **Check** and, if `cheats` is on and the level has an `answer`, **Cheat**, then a line of progress and the lines a level's twists ask for. Everything a button does is also a method on the handle (`undo`, `restart`, `check`, `cheat`, `fit`, `load`, `set`, `destroy`). How a drag is read (pointer events, `dragFinger` and `Reach` through a portal), what the zoom pad does, and what each line under the board says are in [docs/PLAYING.md](../PLAYING.md).

The options are `size`, `givens`, `answer`, `level` and `set` (the level), `lines`, `marks`, `fill`, `colours`, `board` and `coordinates` (the look), `explosions`, `cheats`, `controls`, `chips`, `zoom`, `language`, and the callbacks `onChange`, `onStroke`, `onExplosion` and `onSolve`, which are also DOM events on the host (`tsunagi-change`, `tsunagi-stroke`, `tsunagi-explosion`, `tsunagi-solve`). What each does is in [docs/PLAYING.md](../PLAYING.md).

Ctrl or Cmd with Z undoes. The rules are `game.ts`'s, which are pure and need no
page, so a server can replay a game's strokes.

### The element

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js"></script>
<tsunagi-board size="6" level="3"></tsunagi-board>
<tsunagi-board size="5" givens=".A..." answer="..." marks="numbers" fill="lines" colour-set="soft" board="green" coordinates cheats chips></tsunagi-board>
```

Or `import "@johnmorrisdotca/tsunagi/element/define"` in a bundle. Attributes, each read again
when it changes: `size` with `level` (the package's own levels, fetched when asked; `set="portals"` for the ones with portals) or with `givens` and
`answer`; `marks` (`colours` or `numbers`); `fill` (`marbles` or `lines`); `colour-set` (`marble`,
`bright`, `colour-blind`, `soft`); `board` (`paper`, `wood`, `green`, `blue`, `red`, `black`);
`coordinates`; `explosions` (`on`, `soft`, `off`); `cheats`; `controls="off"`; `chips`; `zoom`;
`progress` (a `code` from an event, to carry on a kept game); `lang`. A look changes at once
without starting a new game; the level, `explosions` and `cheats` start it again. It fires the four
events above and has the methods `undo()`, `restart()`, `check()`, `cheat()` and `fit()`.
Importing either entry on a server is safe.
