---
title: ページで遊ぶ
section: how-to
order: 22
description: 1回の呼び出し、または1つのタグで盤を置きます。オプション、イベント、属性を説明します。
---

## ページで遊ぶ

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

このサイトと同じように遊びます。玉（または線の端）を押して相手の玉までなぞります。線の上を戻ると短くなります。玉をタップするとその線が消えます。線をほかの線に引き込むと相手の線は切り戻され、なぞりはポータルを通ってもう一方の輪から出ます。大きな盤（10×10以上）は、拡大と移動の操作がある箱を通して見ます。盤の下には**元に戻す**、**やり直す**、**確かめる**、そして `cheats` が有効で問題に `answer` があれば**ヒント**があり、その下に進み具合の行と、仕掛けに応じた行があります。ボタンでできることはすべて、返るハンドルのメソッドでもできます（`undo`、`restart`、`check`、`cheat`、`fit`、`load`、`set`、`destroy`）。なぞりの読み方（ポインターイベント、`dragFinger` とポータルを通る `Reach`）、拡大の操作、盤の下の各行の内容は [docs/PLAYING.md](../../PLAYING.md)（英語）にあります。

オプションは、問題を指定する `size`、`givens`、`answer`、`level`、`set`、見た目の `lines`、`marks`、`fill`、`colours`、`board`、`coordinates`、そして `explosions`、`cheats`、`controls`、`chips`、`zoom`、`language` と、コールバックの `onChange`、`onStroke`、`onExplosion`、`onSolve` です。コールバックは、ホストの DOM イベント（`tsunagi-change`、`tsunagi-stroke`、`tsunagi-explosion`、`tsunagi-solve`）でもあります。それぞれの働きは [docs/PLAYING.md](../../PLAYING.md)（英語）にあります。

Ctrl または Cmd と Z で元に戻します。ルールは `game.ts` のもので、副作用がなくページも不要なので、サーバーはゲームの筆の動きを再生できます。

### 要素

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tsunagi@1/dist/element-define.js"></script>
<tsunagi-board size="6" level="3"></tsunagi-board>
<tsunagi-board size="5" givens=".A..." answer="..." marks="numbers" fill="lines" colour-set="soft" board="green" coordinates cheats chips></tsunagi-board>
```

ビルドする場合は `import "@johnmorrisdotca/tsunagi/element/define"` でも使えます。属性は変わるたびに読み直します。`size` と `level`（パッケージ自身の問題を、必要なときに取得します。ポータルのあるものは `set="portals"`）、または `givens` と `answer`。`marks`（`colours` か `numbers`）、`fill`（`marbles` か `lines`）、`colour-set`（`marble`、`bright`、`colour-blind`、`soft`）、`board`（`paper`、`wood`、`green`、`blue`、`red`、`black`）、`coordinates`、`explosions`（`on`、`soft`、`off`）、`cheats`、`controls="off"`、`chips`、`zoom`、`progress`（保存したゲームを続けるための、イベントの `code`）、`lang` です。見た目の変更は新しいゲームを始めずにすぐ反映し、問題、`explosions`、`cheats` の変更はゲームを始め直します。上の4つのイベントを出し、`undo()`、`restart()`、`check()`、`cheat()`、`fit()` のメソッドがあります。どちらのエントリーもサーバーで読み込んで安全です。
