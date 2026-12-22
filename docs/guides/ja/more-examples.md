---
title: そのほかの例
section: how-to
order: 21
description: サーバーでの確認、描画、見た目、保存、イベント、解を数える、盤の生成、問題の読み込みを、コードと一緒に説明します。
---

## そのほかの例

### API だけをサーバーで使う

```ts
import { checkTsunagiAnswer, dailyTsunagiLevel } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_6 } from "@johnmorrisdotca/tsunagi/levels-6";

const today = dailyTsunagiLevel(6, new Date());   // the level of the day at 6×6: 1 to 256
const [givens, answer] = TSUNAGI_6[today! - 1];     // send `givens` to the browser; keep `answer`
const answerFromThePlayer = answer;                 // here it stands in for the text the player sent
console.log(checkTsunagiAnswer(6, givens, answerFromThePlayer)); // { ok: true } or { ok: false, reason }, in O(cells)
```

サーバーでメインのエントリーを読み込んでも安全です。ページには触れません。

### タグ1つ、ビルドツールなし

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js"></script>
<tsunagi-board size="6" level="3"></tsunagi-board>
<script>
  document.querySelector("tsunagi-board").addEventListener("tsunagi-solve", (event) => console.log(event.detail.answer));
</script>
```

Angular（`CUSTOM_ELEMENTS_SCHEMA` を使う単独コンポーネント）、Next.js などのサーバーで描画するフレームワーク（クライアントコンポーネントで定義のエントリーを読み込むか、effect の中で `mountTsunagi` を呼びます）は [docs/FRAMEWORKS.md](../../FRAMEWORKS.md)（英語）にあります。`pnpm test:frameworks` は、これらの作例すべてを梱包したパッケージから5つのそれぞれでビルドし、Chromium と WebKit で動かします。

### ほかに何もないページ

これを `level.html` として保存して開きます。スクリプト1つとタグ1つで、ボタン、言葉、ゲームの状況を伝える盤の下の1行が付いた問題が遊べます。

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

### 解答を持たないサーバー

解けたかを確認するサーバーや、誰がどの問題を解いたかを一覧にするサーバーに必要なのは、問題の盤だけです。プレーヤーが解答を送り、確認がそれが解答かどうかを答えます。`layouts` のエントリーは、解答なしのすべての盤を、問題の約3分の1のバイト数で持っています。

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

### 盤を SVG の文字列として描く

`drawTsunagi` は文字列を返すので、盤をページ、ファイル、メール、画像に入れられ、サーバーはページがまったくなくても描けます。

```ts
import { decodeLayout, linesOfAnswer } from "@johnmorrisdotca/tsunagi";
import { drawTsunagi } from "@johnmorrisdotca/tsunagi/draw";
import { TSUNAGI_6 } from "@johnmorrisdotca/tsunagi/levels-6";

const [givens, answer] = TSUNAGI_6[2];
const layout = decodeLayout(givens, 6)!;
const svg = drawTsunagi(layout, { lines: linesOfAnswer(layout, answer)!, marks: "numbers", fill: "lines", board: "wood", style: true });
console.log(svg.startsWith("<svg"), svg.includes("tsu-line"));  // true true
```

`style: true` は図のスタイルを中に入れるので、その文字列だけで画像になります。ファイルに書き出せば、誰でも開ける画像になります。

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

### 自分の見た目

盤は色の見た目で、色の組は `[hue, saturation, lightness]` の一覧を順に繰り返し使います。各色は `.tsunagi` のカスタムプロパティでもあるので、ページは CSS で1色だけを変えることもできます。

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

### 副作用のない関数で扱うゲーム

遊びのルールは、ただの値を扱う関数です。`newTsunagiGame`、`pressGame`、`dragGame`、`liftGame`、`undoGame` などは、それぞれゲームを受け取って新しいゲームを返します。そのため、サーバーは筆の動きを再生でき、テストはゲームを遊べ、自分のページは結果を描けます。1筆ずつの例は[関数で扱うゲーム（英語）](../../GAME_AS_FUNCTIONS.md)にあります。

### 描きかけのゲームを保存して、続きから遊ぶ

線には短いコード（`encodeLines`、`decodeLines`）があるので、ゲームをデータベースの列やページ自身の保存領域に残し、続きから遊べます。要素と `mountTsunagi` は、すべてのイベントで同じコード（`detail.code`）を渡し、`progress` として受け取ります。例は[描きかけのゲームを保存する（英語）](../../KEEP_A_GAME.md)にあります。

### 盤のイベントを受け取る

要素は `detail` を持つ DOM イベントで状態を伝えます。1筆ごとの `tsunagi-change`、`tsunagi-stroke`、`tsunagi-explosion`、`tsunagi-solve` です。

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

### ポータルのある問題を読み込む

2つめの問題の一式はポータルのある盤で、1つめと同じように大きさごとに読み込みます。

```ts
import { challengesOf, decodeLayout, levelCountOf } from "@johnmorrisdotca/tsunagi";
import { loadTsunagiLevels } from "@johnmorrisdotca/tsunagi/levels";

const levels = await loadTsunagiLevels(7, "portals");          // only 7×7's portal levels are fetched
const [givens] = levels[0];
const layout = decodeLayout(givens, 7)!;
console.log(levels.length, levelCountOf(7, "portals"));        // 32 32
console.log(layout.portalPairs.length, challengesOf(givens));  // the portals this board has, and what it asks of a player
```
