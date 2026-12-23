---
title: More examples
section: how-to
order: 21
description: Server checks, drawing, looks, saved games, events, the solver, the generator and levels, each with code.
---

## More examples

### The API alone, on a server

```ts
import { checkTsunagiAnswer, dailyTsunagiLevel } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_6 } from "@johnmorrisdotca/tsunagi/levels-6";

const today = dailyTsunagiLevel(6, new Date());   // the level of the day at 6×6: 1 to 256
const [givens, answer] = TSUNAGI_6[today! - 1];     // send `givens` to the browser; keep `answer`
const answerFromThePlayer = answer;                 // here it stands in for the text the player sent
console.log(checkTsunagiAnswer(6, givens, answerFromThePlayer)); // { ok: true } or { ok: false, reason }, in O(cells)
```

Importing the main entry on a server is safe: it touches no page.

### One tag, no bundler

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js"></script>
<tsunagi-board size="6" level="3"></tsunagi-board>
<script>
  document.querySelector("tsunagi-board").addEventListener("tsunagi-solve", (event) => console.log(event.detail.answer));
</script>
```

Angular (a standalone component with `CUSTOM_ELEMENTS_SCHEMA`), Next.js and other server-rendering frameworks (import the define entry from a client component, or call `mountTsunagi` in an effect) are in [docs/FRAMEWORKS.md](../FRAMEWORKS.md); `pnpm test:frameworks` builds all of these recipes from the packed tarball, for each of the five, in Chromium and WebKit.

### A page with nothing else

Save this as `level.html` and open it. One script, one tag, and a level to play, with the buttons, the words and a line under the board that says where the game stands.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>A Tsunagi level</title>
  </head>
  <body>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js"></script>
    <tsunagi-board size="7" level="12" marks="numbers" fill="lines" board="wood" chips cheats></tsunagi-board>
    <p id="said">Join every pair of marbles.</p>
    <script type="module">
      const board = document.querySelector("tsunagi-board");
      board.addEventListener("tsunagi-solve", (event) => {
        document.getElementById("said").textContent = event.detail.helped ? "Solved, with help." : "Solved on your own.";
      });
    </script>
  </body>
</html>
```

### A server that keeps no answers

A server that checks a solve, or lists who solved which level, needs a level's board and nothing more: the player sends an answer, and the check says whether it is one. The `layouts` entry holds every board without its answer, at about a third of the bytes of the levels.

```ts
import { checkTsunagiAnswer } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_LAYOUTS } from "@johnmorrisdotca/tsunagi/layouts";

/** Is `submitted` a solve of level `level` at `size`? Nothing is stored but the boards. */
function isSolve(size: number, level: number, submitted: string): boolean {
  const givens = TSUNAGI_LAYOUTS[size]?.[level - 1];
  return givens !== undefined && checkTsunagiAnswer(size, givens, submitted).ok;
}

console.log(isSolve(5, 1, "ABBBBACDEFACDEFACDEFCCDDF")); // true
console.log(isSolve(5, 1, "ABBBBACDEFACDEFACDEFCCDDD")); // false
console.log(isSolve(5, 9999, "anything"));               // false: there is no such level
```

### Draw a board as SVG text

`drawTsunagi` returns text, so a board can go in a page, a file, an email or an image, and a server can draw one with no page at all.

```ts
import { decodeLayout, linesOfAnswer } from "@johnmorrisdotca/tsunagi";
import { drawTsunagi } from "@johnmorrisdotca/tsunagi/draw";
import { TSUNAGI_6 } from "@johnmorrisdotca/tsunagi/levels-6";

const [givens, answer] = TSUNAGI_6[2];
const layout = decodeLayout(givens, 6)!;
const svg = drawTsunagi(layout, { lines: linesOfAnswer(layout, answer)!, marks: "numbers", fill: "lines", board: "wood", style: true });
console.log(svg.startsWith("<svg"), svg.includes("tsu-line"));  // true true
```

`style: true` puts the drawing's style inside it, so the text stands alone as an image. Written to a file it is a picture anyone can open:

```js
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { decodeLayout, linesOfAnswer } from "@johnmorrisdotca/tsunagi";
import { drawTsunagiCode } from "@johnmorrisdotca/tsunagi/draw";
import { TSUNAGI_6 } from "@johnmorrisdotca/tsunagi/levels-6";

const [givens, answer] = TSUNAGI_6[2];
const lines = linesOfAnswer(decodeLayout(givens, 6), answer);
const file = join(tmpdir(), "tsunagi-level-3.svg");
writeFileSync(file, drawTsunagiCode(givens, 6, { lines, style: true, board: "green" }));
console.log("wrote", file.endsWith(".svg"));
```

### A look of your own

A board is a look of colours, and a colour set is a list of `[hue, saturation, lightness]`, used round and round. Each colour is also a custom property on `.tsunagi`, so a page can change a single one with CSS instead.

```ts
import { decodeLayout, linesOfAnswer } from "@johnmorrisdotca/tsunagi";
import { drawTsunagi, TSUNAGI_BOARDS, TSUNAGI_COLOUR_SET_NAMES } from "@johnmorrisdotca/tsunagi/draw";
import { TSUNAGI_7 } from "@johnmorrisdotca/tsunagi/levels-7";

const [givens, answer] = TSUNAGI_7[0];
const layout = decodeLayout(givens, 7)!;
const svg = drawTsunagi(layout, {
  lines: linesOfAnswer(layout, answer)!,
  board: { paper: ["#f6efe0", "#e8dcc0"], frame: "#7a5b2e", grid: "#bfae8a", ink: "#2b2118", coordinate: "#5b3d1c" },
  colours: [[12, 80, 52], [200, 70, 50], [48, 90, 55], [320, 60, 55]],
  coordinates: true,
});
console.log(Object.keys(TSUNAGI_BOARDS), TSUNAGI_COLOUR_SET_NAMES);
console.log(svg.includes("tsu-coordinate"));
```

```css
/* or change one colour for every board on the page */
tsunagi-board, .tsunagi { --tsu-ink: #2b2118; --tsu-frame: #7a5b2e; }
```

### A game as pure functions

The rules of play are functions over plain values: `newTsunagiGame`, `pressGame`, `dragGame`, `liftGame`, `undoGame` and the rest each take a game and return a new one, so a server can replay a game's strokes, a test can play one, and a page of your own can draw the result. A worked game, stroke by stroke, is in [A game as pure functions](../GAME_AS_FUNCTIONS.md).

### Keep a game half drawn, and come back to it

Lines have a short code (`encodeLines`, `decodeLines`), so a game can be kept in a database column or in a page's own storage, and carried on from it. The element and `mountTsunagi` hand the same code over in every event (`detail.code`) and take it back as `progress`. The example is in [Keep a game half drawn](../KEEP_A_GAME.md).

### Listen to the board

The element speaks through DOM events that carry a `detail`: `tsunagi-change` after every stroke, `tsunagi-stroke`, `tsunagi-explosion` and `tsunagi-solve`.

```ts no-run
type Solve = { answer: string; helped: "cheated" | "explosions-soft" | "explosions-off" | null };

const board = document.querySelector("tsunagi-board")!;
board.addEventListener("tsunagi-change", (event) => {
  const { code, progress } = (event as CustomEvent).detail;   // `code` keeps the game; `progress` says where it stands
  localStorage.setItem("level-12", code);
  console.log(progress);
});
board.addEventListener("tsunagi-solve", (event) => {
  const { answer, helped } = (event as CustomEvent<Solve>).detail;
  fetch("/solves", { method: "POST", body: JSON.stringify({ level: 12, answer, helped }) });
});
```

### Load the levels with portals

The second set of levels is boards with portals, loaded by size like the first.

```ts
import { challengesOf, decodeLayout, levelCountOf } from "@johnmorrisdotca/tsunagi";
import { loadTsunagiLevels } from "@johnmorrisdotca/tsunagi/levels";

const levels = await loadTsunagiLevels(7, "portals");          // only 7×7's portal levels are fetched
const [givens] = levels[0];
const layout = decodeLayout(givens, 7)!;
console.log(levels.length, levelCountOf(7, "portals"));        // 32 32
console.log(layout.portalPairs.length, challengesOf(givens));  // the portals this board has, and what it asks of a player
```
