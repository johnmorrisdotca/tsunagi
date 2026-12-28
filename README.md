<p align="center"><a href="https://johnmorrisdotca.github.io/tsunagi/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/thumbnail.png" alt="Tsunagi: three finished boards, every pair of marbles joined by a line, a square grid on paper, a hexagon on wood and bridges on blue." width="1200"></picture></a></p>

<h1 align="center">Tsunagi <sub>繋ぎ</sub> — Connect-the-pairs line puzzle</h1>

<p align="center"><strong>A line-joining logic puzzle for JavaScript and TypeScript.</strong><br>
Join each pair of marbles with a line, every line its own, until the board is full. Layouts and answers as short codes, the rules a line keeps, a solver that counts answers, a seeded generator, walls, bridges, waypoints, portals and hexagon boards, a difficulty measure, and 2,368 levels from 4×4 to 30×30, and 256 more with portals, each proved to have exactly one answer. The board drawn as SVG, in colours or numbers, dots or lines, and played by touch, mouse and keyboard in any page with one call or one tag. No dependencies.</p>

<p align="center" lang="ja">組になった玉を線で結び、盤をすべて埋めるロジックパズルです。<br>
JavaScript と TypeScript で使えます。レイアウトと解答は短いコードで、線のルール、解を数えるソルバー、シード付きの生成器、壁、橋、中継点、ワープ、六角形の盤、難しさの尺度があります。4×4 から 30×30 までの 2,368 問と、ワープのある 256 問は、どれも解がちょうど1つだと証明しています。盤は SVG で、色か数字、点か線で描き、呼び出し1回かタグ1つで、どのページでもタッチ、マウス、キーボードで遊べます。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/tsunagi/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/tsunagi/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tsunagi"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/tsunagi?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/tsunagi/docs/api/main/index.html"><img alt="24.3 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-24.3%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tsunagi#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/tsunagi/"><strong>Play a level →</strong></a> · <a href="https://johnmorrisdotca.github.io/tsunagi/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/tsunagi/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/tsunagi/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/hero-desk-light.webp" alt="The demo on a desk: its header, the size and level choices, then a 7×7 board on green felt with five of seven pairs joined, the Undo, Restart and Check buttons and the line '5 of 7 joined · 73% of the board'" width="600">
</picture>
<br><em>The demo on a desk: a 7×7 level with five of its seven pairs joined.<br>机の画面のデモ：7×7 の問題で、7組のうち5組がつながっています。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: a 6×6 board on green felt with three of eight pairs joined, the three buttons, the progress line and the first of the settings" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.<br>スマートフォンの日本語表示。端末のライトとダークに合わせます。</em>
</td>
</tr>
</table>

Tsunagi is a pair-linking puzzle: each pair of marbles is joined by its own
line until the board is full. It is played at
[itsutsu.com](https://itsutsu.com/games/tsunagi), which this package was taken
out of, and in [the demo](https://johnmorrisdotca.github.io/tsunagi/), with
nothing to install.

Tsunagi は、組になった玉をそれぞれの線で結び、盤をすべて埋めるパズルです。このパッケージのもとになった [itsutsu.com](https://itsutsu.com/games/tsunagi) と、何もインストールしなくてよい[デモ](https://johnmorrisdotca.github.io/tsunagi/)で遊べます。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/tsunagi
```

```ts
import { allJoined, answerOf, checkTsunagiAnswer, decodeLayout, dragThrough, noLines, pressAt } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_5 } from "@johnmorrisdotca/tsunagi/levels-5";

const [givens, answer] = TSUNAGI_5[0];         // level 1 at 5×5: its layout and its one answer
const layout = decodeLayout(givens, 5)!;        // the marbles, walls, bridges and waypoints, as numbers

let lines = noLines(layout);                     // nothing drawn yet
({ lines } = pressAt(layout, lines, layout.ends[0][0]));   // a finger down on the first marble…
lines = dragThrough(layout, lines, 0, 5);        // …and drawn down a row to cell 5, as a line may go

allJoined(layout, lines);                        // has every pair been joined?
checkTsunagiAnswer(5, givens, answerOf(layout, lines));   // { ok: true } or { ok: false, reason }
```

And in a page, a level to play, by touch, mouse and keyboard, with nothing else to set up:

ページに置けば、ほかに何も用意しなくても、タッチ、マウス、キーボードで遊べる問題になります。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js"></script>
<tsunagi-board size="6" level="3" marks="numbers" fill="lines" board="wood"></tsunagi-board>
```

## Who it is for / こんな人のために

- **Puzzle sites and apps** that want Tsunagi with the rules already right: fixed levels everybody plays alike, a check a server can trust in O(cells), and the drawing a finger does (press, drag, let go) as pure functions.
  **パズルのサイトやアプリ**：ルールが正しく実装された Tsunagi がほしい場合に使えます。全員が同じように遊ぶ固定の問題、O(cells) でサーバーが信頼できる確認、そして指で線を引く操作（押す、なぞる、離す）を副作用のない関数にしています。
- **Anyone making line puzzles of their own**, who wants a solver that counts answers, a generator that makes boards with exactly one, and the twists (walls, bridges, waypoints, a board that wraps, hexagons) to vary them.
  **自分で線のパズルを作る人**：解の数を数えるソルバー、解がちょうど1つの盤を作る生成器、変化をつける仕掛け（壁、橋、中継点、巡る盤、六角形）があります。
- **Pages that just want the board**: it draws itself as SVG text (colours or numbers on the marbles, dots or lines, four colour sets, six boards), and plays itself in an element or one function call, with Undo, Restart, Check, Cheat, the zoom pad a big board needs, and its words in English, Japanese and French.
  **盤だけがほしいページ**：盤は SVG の文字列として描かれ（玉は色か数字、点か線、4つの色の組、6種類の盤）、要素1つか関数1回で遊べます。元に戻す、やり直す、確かめる、ヒント、大きな盤に必要な拡大の操作があり、言葉は英語、日本語、フランス語です。

## Features / 機能

Levels everybody plays alike, a level of the day, a check a server can trust, a solver, a generator and a board to play on any page, with no dependencies. [Features](docs/guides/features.md) describes each one.

全員が同じように遊ぶ問題、今日の問題、サーバーが信頼できる確認、ソルバー、生成器、どのページでも遊べる盤があり、依存パッケージはありません。それぞれの説明は[機能](docs/guides/ja/features.md)にあります。

### What's in it / 中身

Every picture is a real board, drawn by the package, taken from [the demo](https://johnmorrisdotca.github.io/tsunagi/) in light and dark.

どの画像も、パッケージが描いた本物の盤で、[デモ](https://johnmorrisdotca.github.io/tsunagi/)のライトとダークの表示から撮っています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/colours-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/colours-desk-light.webp" alt="A finished 7×7 level on paper, each pair joined by a line in its own colour" width="300">
</picture>
<br><em><strong>Colours and dots.</strong> Each pair has a colour, and its cells are washed in it. The default look; see <a href="#drawing-a-board--盤を描く">Drawing a board</a>.<br><strong>色と点。</strong> 組ごとに色があり、そのマスが同じ色で塗られます。これが既定の見た目です。<a href="#drawing-a-board--盤を描く">盤を描く</a>を見てください。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/numbers-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/numbers-desk-light.webp" alt="A finished 6×6 level on wood, each pair told by its number on a plain marble" width="300">
</picture>
<br><em><strong>Numbers and lines.</strong> <code>marks: "numbers"</code> and <code>fill: "lines"</code> tell the pairs apart without colour.<br><strong>数字と線。</strong> <code>marks: "numbers"</code> と <code>fill: "lines"</code> で、色がなくても組を区別できます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/colour-blind-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/colour-blind-desk-light.webp" alt="A finished 7×7 level on a black board with row and column marks, in the colour-blind colour set" width="300">
</picture>
<br><em><strong>A colour-blind set, coordinates.</strong> Four colour sets, six boards, and row and column marks for talking about a cell.<br><strong>色の見分けにくい人向けの組と座標。</strong> 4つの色の組、6種類の盤、マスを言葉で伝えるための行と列の印があります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/walls-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/walls-desk-light.webp" alt="A finished 6×6 level on green with a dark wall bar between two cells and a blocked square" width="300">
</picture>
<br><em><strong>Walls and blocked cells.</strong> A bar stops a line; a dark square is a cell no line may enter.<br><strong>壁とふさがれたマス。</strong> 棒は線を止めます。暗い四角は線が入れないマスです。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/bridges-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/bridges-desk-light.webp" alt="A finished 6×6 level on blue where one line crosses a bridge and another passes under it" width="300">
</picture>
<br><em><strong>Bridges.</strong> One line goes across, another goes down under it.<br><strong>橋。</strong> 1本の線は上を渡り、もう1本は下をくぐります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/waypoints-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/waypoints-desk-light.webp" alt="A finished 6×6 level on paper with a waypoint ring in one pair's colour" width="300">
</picture>
<br><em><strong>Waypoints.</strong> A ring is a cell its pair's line must go through.<br><strong>中継点。</strong> 輪は、その組の線が必ず通るマスです。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/wrap-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/wrap-desk-light.webp" alt="A finished 6×6 level on red whose edges join, with the far edge faded round it and a dashed rim" width="300">
</picture>
<br><em><strong>A board that wraps.</strong> A line leaving one side comes back on the opposite one.<br><strong>巡る盤。</strong> 一方の端から出た線は、反対の端から戻ってきます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/hexagon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/hexagon-desk-light.webp" alt="A finished 7×7 hexagon level on wood, made of six-sided cells" width="300">
</picture>
<br><em><strong>Hexagons.</strong> A honeycomb of six-sided cells, six ways round.<br><strong>六角形。</strong> 六角形のマスのハチの巣で、6方向に進めます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/portals-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/portals-desk-light.webp" alt="A finished 7×7 level with portals: two purple rings marked α, one where a line goes in and one where it comes out" width="300">
</picture>
<br><em><strong>Portals.</strong> A line that goes into one ring comes out of the other.<br><strong>ワープ。</strong> 一方の輪に入った線は、もう一方から出てきます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/big-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tsunagi/main/docs/images/big-desk-light.webp" alt="A finished 30×30 level drawn as lines only, dozens of coloured lines filling nine hundred cells" width="300">
</picture>
<br><em><strong>Big boards.</strong> Up to 30×30, each with one answer, played through a zoom and move pad.<br><strong>大きな盤。</strong> 30×30 まであり、解は1つです。拡大と移動の操作で遊びます。</em>
</td>
</tr>
</table>

[Build a fixed or daily puzzle embed](https://johnmorrisdotca.github.io/tsunagi/builder.html). Use `grid` and `daily` for the puzzle, `size` and `width` for display, and `theme` and `label` for presentation. The [embed guide](docs/embeds.md) covers properties and event messages.

[固定の問題や今日の問題の埋め込みを作る](https://johnmorrisdotca.github.io/tsunagi/builder.html)ページがあります。問題には `grid` と `daily`、表示には `size` と `width`、見せ方には `theme` と `label` を使います。[埋め込みのガイド（英語）](docs/embeds.md)に、プロパティとイベントのメッセージの説明があります。

## Use it in your project / プロジェクトで使う

Tsunagi is three things, each usable without the others: **the puzzle** (rules, solver, generator and levels, as plain functions over strings), **the drawing** (SVG text), and **the page** (a mounted board or a tag). The table in [Entry points](docs/guides/entry-points.md) says which entry holds which. The examples are at 6×6.

Tsunagi は3つの部分でできていて、それぞれ単独で使えます。**パズル**（ルール、ソルバー、生成器、問題。文字列を扱うただの関数）、**描画**（SVG の文字列）、**ページ**（置いた盤やタグ）です。どのエントリーに何があるかは、[エントリーポイント](docs/guides/ja/entry-points.md)の表にあります。例は 6×6 です。

### Install under another name / 別の名前でインストールする

```sh
npm install puzzle@npm:@johnmorrisdotca/tsunagi
```

```ts no-check
import { stoneLetters } from "puzzle";
console.log(stoneLetters("A..A"));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/tsunagi
# or: pnpm add @johnmorrisdotca/tsunagi
# or: yarn add @johnmorrisdotca/tsunagi
```

It is ES modules only, with its types included, and needs Node 22 or later when it runs outside a browser. For a page with no bundler, the same files are on a CDN: `https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js` defines the `<tsunagi-board>` tag.

型が付いた ES モジュールだけで、ブラウザーの外で動かすには Node 22 以降が必要です。ビルドツールを使わないページ向けに、同じファイルが CDN にもあります。`https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js` を読み込むと `<tsunagi-board>` タグが定義されます。

### A bundler, and a framework / ビルドツールとフレームワーク

`import "@johnmorrisdotca/tsunagi/element/define"` once, in code that runs in the browser, and `<tsunagi-board>` is a tag like any other. The tag draws itself in the page's own DOM, so the page's CSS reaches it. Its attributes are read again when they change, and it speaks through DOM events (`tsunagi-change`, `tsunagi-stroke`, `tsunagi-explosion`, `tsunagi-solve`) that carry a `detail`.

ブラウザーで動くコードで一度 `import "@johnmorrisdotca/tsunagi/element/define"` すれば、`<tsunagi-board>` はほかのタグと同じように使えます。タグはページ自身の DOM に描くので、ページの CSS が効きます。属性は変わるたびに読み直し、`detail` を持つ DOM イベント（`tsunagi-change`、`tsunagi-stroke`、`tsunagi-explosion`、`tsunagi-solve`）で状態を伝えます。

```jsx
// React 19
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/tsunagi/element/define";

export function Level({ size, level, onSolved }) {
  const board = useRef(null);
  useEffect(() => {
    const listen = (event) => onSolved(event.detail.answer, event.detail.helped);
    board.current?.addEventListener("tsunagi-solve", listen);
    return () => board.current?.removeEventListener("tsunagi-solve", listen);
  }, [onSolved]);
  return <tsunagi-board ref={board} size={String(size)} level={String(level)} />;
}
```

```vue
<!-- Vue 3: tell the compiler the tag is not a Vue component -->
<script setup>
import "@johnmorrisdotca/tsunagi/element/define";
defineProps({ size: Number, level: Number });
</script>
<template>
  <tsunagi-board :size="size" :level="level" @tsunagi-solve="(event) => console.log(event.detail.answer)" />
</template>
<!-- in vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("tsunagi-") } } }) -->
```

```svelte
<!-- Svelte 5 -->
<script>
  import "@johnmorrisdotca/tsunagi/element/define";
  let { size, level } = $props();
  let board;
  $effect(() => {
    const listen = (event) => console.log(event.detail.answer);
    board.addEventListener("tsunagi-solve", listen);
    return () => board.removeEventListener("tsunagi-solve", listen);
  });
</script>
<tsunagi-board bind:this={board} size={size} level={level}></tsunagi-board>
```

Each way of using it is a file in [`examples/`](./examples), built, type-checked or run against the package as npm packs it (`pnpm test:usage`), and its guide holds the same text word for word: [script tag](./docs/guides/html-and-cdn.md), [iframe](./docs/guides/embed-in-an-iframe.md), [Vite and webpack](./docs/guides/bundlers.md), [React, Vue, Svelte and Angular](./docs/guides/frameworks.md), [TypeScript and Node](./docs/guides/typescript-and-node.md).

それぞれの使い方は [`examples/`](./examples) のファイルになっていて、npm で配る形のパッケージに対してビルド、型検査、実行をしています（`pnpm test:usage`）。ガイドには同じ文章がそのまま載っています：[script タグ](./docs/guides/ja/html-and-cdn.md)、[iframe](./docs/guides/ja/embed-in-an-iframe.md)、[Vite と webpack](./docs/guides/ja/bundlers.md)、[React、Vue、Svelte、Angular](./docs/guides/ja/frameworks.md)、[TypeScript と Node](./docs/guides/ja/typescript-and-node.md)。

## Examples / 使用例

Each example is a whole recipe: copy it, and it works. Each is run against the built package (`pnpm test:readme`), so none is a guess, and output is shown under it. The shorter ways in are in [More examples](docs/guides/more-examples.md), and the React, Vue, Svelte and Angular recipes are under [Use it in your project](#use-it-in-your-project--プロジェクトで使う).

どの例も完全な作例で、コピーすればそのまま動きます。どれもビルドしたパッケージに対して実行しているので（`pnpm test:readme`）、当て推量のものはなく、出力はその下にあります。もっと短い始め方は[そのほかの例](docs/guides/ja/more-examples.md)に、React、Vue、Svelte、Angular の作例は[プロジェクトで使う](#use-it-in-your-project--プロジェクトで使う)にあります。

### Check an answer in Node / Node で解答を確かめる

The check reads a finished answer in O(cells), with no search, and says the first thing that is wrong.

この確認は、完成した解答を探索なしで O(cells) で読み、最初に見つかった間違いを伝えます。

```ts
import { checkTsunagiAnswer, decodeLayout } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_5 } from "@johnmorrisdotca/tsunagi/levels-5";

const [givens, answer] = TSUNAGI_5[0];                       // level 1 at 5×5: its layout and its one answer
console.log(checkTsunagiAnswer(5, givens, answer));          // { ok: true }
console.log(checkTsunagiAnswer(5, givens, "x".repeat(25)));  // { ok: false, reason: 'a cell has no line through it' }
console.log(decodeLayout(givens, 5)?.ends);                  // each pair's two marbles, by cell number
```

```text
{ ok: true }
{ ok: false, reason: 'a cell has no line through it' }
[ [ 0, 15 ], [ 1, 4 ], [ 6, 20 ], [ 7, 23 ], [ 8, 18 ], [ 9, 24 ] ]
```

### Today's level, from the date alone / 日付だけで決まる今日の問題

Today's level is a pure function of the date and the size, the same for everybody, with no seed to share and no server to ask.

今日の問題は、日付と大きさだけで決まる副作用のない関数です。全員同じで、共有するシードも、問い合わせるサーバーもいりません。

```ts
import { dailyTsunagiLevel, tsunagiDay } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_7 } from "@johnmorrisdotca/tsunagi/levels-7";

const day = tsunagiDay(new Date("2026-10-01T23:30:00Z"));  // "2026-10-01": a day is counted in UTC
const level = dailyTsunagiLevel(7, day)!;                  // 121
const [givens] = TSUNAGI_7[level - 1];
console.log(day, level, givens.length);                    // 2026-10-01 121 …
```

### Count a board's answers / 盤の解の数を数える

The solver counts answers up to a limit, so a board's single answer is proved and a loose board is told apart from it. A level in this package has exactly one.

ソルバーは上限まで解の数を数えるので、解が1つであることを証明でき、解がいくつもある盤と区別できます。このパッケージの問題の解はちょうど1つです。

```ts
import { countSolutions, decodeLayout } from "@johnmorrisdotca/tsunagi";
import { TSUNAGI_5 } from "@johnmorrisdotca/tsunagi/levels-5";

const level = decodeLayout(TSUNAGI_5[0][0], 5)!;
console.log(countSolutions(level, 2).count);                  // 1: one answer, as every level has

const loose = decodeLayout("A..A............", 4)!;            // two marbles at opposite corners, nothing else
console.log(countSolutions(loose, 2).count);                  // 2: at least two, and the count stops at the limit
```

### Make a board from a seed / シードから盤を作る

A generator makes boards the same way every time for a seed: lay lines at random, cut them back to their ends, and keep the board if the solver finds exactly one answer.

生成器は、同じシードなら毎回同じ方法で盤を作ります。線を無作為に引き、端だけを残して切り、ソルバーが解をちょうど1つ見つければその盤を使います。

```ts
import { candidate, checkTsunagiAnswer, seededRandom } from "@johnmorrisdotca/tsunagi";

const random = seededRandom(7);
let made = null;
for (let tries = 0; tries < 500 && made === null; tries += 1) made = candidate(5, random, 8, 100_000);
console.log(made?.layout, made?.answer, made?.pairs);        // AB.BC..D..E.....EA..D...C ABBBCAADDCEAADCEEADCDDDDC 5
console.log(made && checkTsunagiAnswer(5, made.layout, made.answer).ok); // true
```

A board made this way is not a published level. Published levels are fixed, so that a time on one can be compared with anybody's; a generator is for a board of the day of your own, a practice mode, or a test.

この方法で作った盤は、公開している問題ではありません。公開している問題は固定なので、タイムを誰とでも比べられます。生成器は、自分で作る今日の盤、練習モード、テストに使います。

### Which levels are open, and how hard each is / どの問題が開いているか、それぞれの難しさ

Levels come in blocks of sixteen, and a block opens when every level of the one before is solved. The ladder is a pure function of what a player has solved.

問題は16問ずつのまとまりで、前のまとまりの問題をすべて解くと次が開きます。この順番は、解いた問題だけから決まる副作用のない関数です。

```ts
import { levelCountOf, nextTsunagiLevel, openTsunagiLevels, tsunagiMarks } from "@johnmorrisdotca/tsunagi";

const solved = new Set([1, 2, 3]);
console.log(openTsunagiLevels(7, solved));   // 16: the first block is open from the start
console.log(levelCountOf(7, "classic"));     // 256
console.log(levelCountOf(7, "portals"));     // 32
console.log(tsunagiMarks(7, 12));            // 1 to 5: how hard level 12 at 7×7 is
console.log(nextTsunagiLevel(7, solved));    // the level to offer next
```

[More examples](docs/guides/more-examples.md) covers the API alone on a server, one tag with no bundler, a page with nothing else, a server that keeps no answers, drawing a board as SVG, a look of your own, a game as pure functions, keeping a game, listening to the board and loading the levels with portals.

[そのほかの例](docs/guides/ja/more-examples.md)には、サーバーで API だけを使う方法、ビルドツールなしのタグ1つ、ほかに何もないページ、解答を持たないサーバー、盤の SVG の描画、自分の見た目、関数で扱うゲーム、途中のゲームの保存、盤のイベントの受け取り、ワープのある問題の読み込みがあります。

## The puzzle / パズル

Each letter in a layout is a marble, and each marble has one partner. A line
joins the two, stepping from cell to cell, never crossing another line, and
when every pair is joined every cell is filled. A level has exactly one answer.

レイアウトの1文字が1つの玉で、どの玉にも相手が1つあります。線は2つをマスからマスへ結び、ほかの線とは交わりません。すべての組がつながると、すべてのマスが埋まります。どの問題も解はちょうど1つです。

- **Walls** between two cells, and **blocked** cells, that no line may pass.
  2つのマスの間の**壁**と、**ふさがれた**マス。線は通れません。

The twists are walls, bridges, waypoints, wrap, portals, hexagons, sparse boards, explosions and strokes. [Features](docs/guides/features.md#the-puzzle) says what each one does.

仕掛けは、壁、橋、中継点、巡る盤、ワープ、六角形、線の少ない盤、爆発、筆数です。それぞれの働きは[機能](docs/guides/ja/features.md#パズル)にあります。

## Drawing a board / 盤を描く

The full reference and examples are in the linked guide. See [Drawing a board](./docs/drawing-a-board.md).

全部のリファレンスと例は、リンク先のガイドにあります。[盤を描く（英語）](./docs/drawing-a-board.md)を見てください。

## Playing it in a page / ページで遊ぶ

`mountTsunagi` and `<tsunagi-board>` play a level by touch, mouse and keyboard, with Undo, Restart, Check, Cheat and a zoom pad. [Play in a page](docs/guides/play-in-a-page.md) has the code, the options, the events and the element's attributes.

`mountTsunagi` と `<tsunagi-board>` は、タッチ、マウス、キーボードで遊べる問題を置きます。元に戻す、やり直す、確かめる、ヒント、拡大の操作があります。コード、オプション、イベント、要素の属性は[ページで遊ぶ](docs/guides/ja/play-in-a-page.md)にあります。

## Levels / 問題

| Size / 大きさ | Levels / 問題 | Size / 大きさ | Levels / 問題 | Size / 大きさ | Levels / 問題 |
| --- | --- | --- | --- | --- | --- |
| 4×4 | 192 | 7×7 | 256 | 10×10 | 128 |
| 5×5 | 256 | 8×8 | 256 | 11×11 | 64 |
| 6×6 | 256 | 9×9 | 256 | 12×12 | 128 |
| 13×13 | 128 | 14×14 | 128 | 15×15 | 128 |
| 20×20 | 64 | 25×25 | 64 | 30×30 | 64 |

The entry points, `@johnmorrisdotca/tsunagi/levels-4` to `/levels-30`, `/levels-portals`, `/layouts`, `/marks` and `/renumbered` among them, are listed under [Entry points](docs/guides/entry-points.md).

`@johnmorrisdotca/tsunagi/levels-4` から `/levels-30`、`/levels-portals`、`/layouts`、`/marks`、`/renumbered` などのエントリーポイントは、[エントリーポイント](docs/guides/ja/entry-points.md)に一覧があります。

[Portals and the level of the day](docs/guides/portals-and-daily.md) describes the second set of levels and how today's level is chosen.

[ワープと今日の問題](docs/guides/ja/portals-and-daily.md)では、2つめの問題の一式と、今日の問題の決め方を説明しています。

## API

The [documentation](https://johnmorrisdotca.github.io/tsunagi/docs/) includes bilingual guides, local search, signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/tsunagi/api.html) preserves export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/tsunagi/docs/)には、英語と日本語のガイド、ページ内の検索、型の書き方、引数、戻り値、確認済みの例があり、`pnpm docs:site` がソースから作ります。[API の索引](https://johnmorrisdotca.github.io/tsunagi/api.html)は公開しているものへのアンカーを保ちます。

[Entry points and first calls](docs/guides/entry-points.md) lists every import and the functions to learn first.

[エントリーポイントと最初の呼び出し](docs/guides/ja/entry-points.md)には、すべての import 先と、最初に覚える関数があります。

## Theming / 見た目の設定

The drawing and the playable board are coloured by custom properties, and a page sets only the ones it wants different. [Theming](docs/guides/theming.md) lists every property with its light and dark values.

図と遊べる盤の色はカスタムプロパティで決まり、ページは変えたいものだけを指定します。[見た目の設定](docs/guides/ja/theming.md)に、すべてのプロパティとライトとダークの値があります。

## Limits / 上限

Sizes run from 4×4 to 30×30, and every limit with a name is exported. [Limits](docs/guides/limits.md) lists them all.

大きさは 4×4 から 30×30 までで、名前のある上限はすべて公開しています。すべての一覧は[上限](docs/guides/ja/limits.md)にあります。

## Accessibility / アクセシビリティ

The board is labelled for screen readers, pairs can be told apart without colour, and it is played by touch, pointer or keyboard. [Accessibility](docs/guides/accessibility.md) says how.

盤には画面読み上げ用のラベルがあり、色がなくても組を区別でき、タッチ、ポインター、キーボードで遊べます。詳しくは[アクセシビリティ](docs/guides/ja/accessibility.md)にあります。

## Browser support / ブラウザーの対応

Any browser with ES2020 modules, custom elements, pointer events and CSS `aspect-ratio`: Chrome and Edge 88, Safari 15, Firefox 89, all from 2021 on. The element draws in the page's own DOM, with no shadow DOM and no CSS the page cannot reach. The demo is played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width; Firefox is not in that run. The package itself (everything but the drawing and the page) needs no DOM: it runs in Node 22 or later (CI tests 22 and 24). Deno and Bun are not tested.

ES2020 のモジュール、カスタム要素、ポインターイベント、CSS の `aspect-ratio` に対応したブラウザーで動きます（Chrome と Edge 88、Safari 15、Firefox 89。すべて2021年以降のものです）。要素はページ自身の DOM に描くので、シャドウ DOM はなく、ページが手の届かない CSS もありません。デモは、本物の Chromium でスマートフォンの幅（タッチ操作）と机の画面の幅、Safari のエンジンである WebKit でスマートフォンの幅で動かしていて、Firefox はこの中に含みません。パッケージ自体（描画とページを除くすべて）は DOM が不要で、Node 22 以降で動きます（CI は22と24でテストします）。Deno と Bun はテストしていません。

## Languages / 言語

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's (`fr-CA` and any other `fr-*` tag is French), and followed when the page's `lang` changes. The demo has a chooser of its own for English and Japanese and takes the browser's language on a first visit; its builder and embed page also offer French. The board's words (`TSUNAGI_STRINGS`, read with `tsunagiSay`) are in all three. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md) and [docs/strings-fr.md](./docs/strings-fr.md), and there is an [issue template](https://github.com/johnmorrisdotca/tsunagi/issues/new?template=fix-a-translation.md) for fixing one. Any other language is a table of your own, passed beside these.

英語、日本語、フランス語があり、`language` オプション、ホストの `lang`、またはページの `lang` で選びます（`fr-CA` などの `fr-*` のタグはフランス語です）。ページの `lang` が変わると合わせて変わります。デモには英語と日本語を選ぶ部品があり、初めて開いたときはブラウザーの言語を使います。作成ページと埋め込みページではフランス語も選べます。盤の言葉（`TSUNAGI_STRINGS`。`tsunagiSay` で読みます）は3つすべてにあります。**日本語とフランス語：あります。母語話者の確認はまだです。直しを歓迎します。** すべての言葉は、英語と並べて [docs/strings-ja.md](./docs/strings-ja.md) と [docs/strings-fr.md](./docs/strings-fr.md) にあり、直すための [issue のひな形](https://github.com/johnmorrisdotca/tsunagi/issues/new?template=fix-a-translation.md)があります。ほかの言語は、自分の表を一緒に渡して使えます。

## Roadmap / 今後の予定

Not here yet, and each welcome as an [issue](https://github.com/johnmorrisdotca/tsunagi/issues):

まだないものは次のとおりです。どれも [issue](https://github.com/johnmorrisdotca/tsunagi/issues) を歓迎します。

- More keyboard tutorials for the portal and hexagon boards.
  ワープと六角形の盤の、キーボードの練習の追加。
- A command line: check an answer, count a board's answers, and print a level as text.
  コマンドライン：解答を確かめる、盤の解の数を数える、問題を文字で表示する。

Left out on purpose: levels made from a seed when the page opens (a fixed level is what lets times be compared), and any account, ranking or storage. A page keeps its own games: the events hand them over.

あえて入れていないもの：ページを開くときにシードから作る問題（時間を比べられるのは固定の問題だからです）と、アカウント、順位表、保存の機能です。ゲームの保存はページ側で行い、イベントでデータを受け取ります。

## Architecture / 設計

The rules, the solver, the generator and the game in play are plain functions over short codes,
with no DOM. The drawing is SVG text in an entry of its own, so a server that only checks an
answer never loads it, and the page's part (the mount and the element) is another. Each size's
levels is an entry of its own, so a page loads only the size it shows.

ルール、ソルバー、生成器、遊んでいる最中のゲームは、短いコードを扱うただの関数で、DOM を使いません。描画は専用のエントリーにある SVG の文字列なので、解答を確認するだけのサーバーは読み込みません。ページの部分（置く関数と要素）は別のエントリーです。大きさごとの問題もそれぞれ別のエントリーなので、ページは表示する大きさだけを読み込みます。

The whole tree, with a line on each file, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md); the [development guide](docs/guides/development.md#the-source-tree) sums it up.

各ファイルを1行で説明した全体の構成は [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)（英語）にあります。まとめは[開発のガイド](docs/guides/ja/development.md#ソースの構成)にあります。

<a name="the-name"></a>

## The name / 名前

*Tsunagi* (繋ぎ) is Japanese for "joining", "a link": what holds two things
together. It comes from the verb *tsunagu* (繋ぐ), to tie, to connect, to hold
hands, and is said in three beats, *tsu-na-gi*. In the puzzle every pair of
marbles is joined by its own line, and the lines together fill the board.

*繋ぎ*（つなぎ）は「つなぐこと」「結び付き」を意味する日本語で、2つのものを結ぶものを指します。動詞の「繋ぐ」（結ぶ、接続する、手をつなぐ）から来ていて、*つ・な・ぎ*の3拍で読みます。このパズルでは、すべての玉の組がそれぞれの線でつながり、線を合わせると盤が埋まります。

## Where it comes from, and where it is used / 生まれた理由と、使われている場所

Tsunagi was built for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began with. The line-joining puzzle was made there, level by level, each proved to have one answer and each checked on a server in O(cells); once it stood alone it seemed worth sharing.

Tsunagi は [Itsutsu](https://itsutsu.com) のために作りました。自分のペースで遊ぶボードゲーム、パズル、カードゲーム、サイコロゲームのサイトです。*五つ*（いつつ）は「5」を意味する日本語で、このサイトが最初に始めた五目並べに由来します。線をつなぐパズルはそこで1問ずつ作り、それぞれの解が1つだと証明し、サーバーで O(cells) で確認していました。単独で使えるようになったので、公開する価値があると考えました。

### Used by / 使っているところ

- [Itsutsu](https://itsutsu.com), for its Tsunagi puzzle, every level and the check.
  [Itsutsu](https://itsutsu.com)。Tsunagi のパズル、すべての問題と確認に使っています。

Using Tsunagi in something? Open an *Add my project* issue and we will add you.

Tsunagi を何かに使っていますか。*Add my project* の issue を開いてください。こちらに追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Tsunagi is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Tsunagi は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up. Not on npm yet.
  日本の名字を調べる。npm ではまだ公開していません。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Tsunagi.** All the demos share one header and footer and link to each other.

**このパッケージは Tsunagi です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

`pnpm check` runs Biome (Kazoku UI settings), strict TypeScript, the build, Vitest with a V8 coverage floor, and package and size checks. CI runs Playwright with axe and desktop screenshot checks.

`pnpm check` で Biome（Kazoku UI の設定）、TypeScript の厳密な型チェック、ビルド、Vitest の V8 カバレッジ下限、パッケージとサイズを検証します。CI では Playwright でデモを操作し、axe の検査とスクリーンショット比較を行います。

The commands are in [Development](docs/guides/development.md).

コマンドは[開発](docs/guides/ja/development.md)にあります。

## Contributing / 貢献

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) を見てください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the check or the solver run for long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。確認やソルバーを長時間動かし続ける方法や、描画の外に出るマークアップは、公開の issue ではなく[セキュリティの方針](./SECURITY.md)に従って知らせてください。

## Changes / 変更の記録

Every release is written up in [CHANGELOG.md](./CHANGELOG.md), newest first, with its date. A level keeps its number, its board and its answer from one release to the next, so a solve kept by any version is still the same solve, and a change to what the package exports follows semantic versioning. The releases, each with its tarball, are on the [releases page](https://github.com/johnmorrisdotca/tsunagi/releases).

すべてのリリースは、新しい順に日付付きで [CHANGELOG.md](./CHANGELOG.md) に書いています。問題の番号、盤、解はリリースをまたいで変わらないので、どのバージョンで保存した解答も同じ解答です。パッケージが公開するものの変更は、セマンティックバージョニングに従います。各リリースとその tarball は[リリースのページ](https://github.com/johnmorrisdotca/tsunagi/releases)にあります。

## Licence / ライセンス

MIT, © John Morris. The levels are part of the package and under the same licence.

MIT、© John Morris。問題はパッケージの一部で、同じライセンスです。
