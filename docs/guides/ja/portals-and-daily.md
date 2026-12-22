---
title: ポータルと今日の問題
section: explanation
order: 23
description: 2つめの問題の一式と、今日の問題の決め方です。
---

## ポータルと今日の問題

```ts
import { loadTsunagiLevels, openTsunagiLevels, TSUNAGI_LEVEL_COUNTS } from "@johnmorrisdotca/tsunagi/levels";

const sevens = await loadTsunagiLevels(7);       // 256 levels, easiest first; only 7×7 is fetched
openTsunagiLevels(7, new Set([1, 2, 3]));         // 16: the first block of sixteen is open from the start
const portals = await loadTsunagiLevels(7, "portals");   // the 32 levels with portals at 7×7
```

どの問題もスクリプトで一度だけ作り、ビルドのたびに改めて証明しています。解はちょうど1つで、保存しているものです。問題は16問ずつのまとまりになっていて、各まとまりは平均して前のまとまりよりやさしくならず、前のまとまりの問題をすべて解くと開きます。`TSUNAGI_MARKS`（`@johnmorrisdotca/tsunagi/marks`）はすべての問題を1から5で評価します。作り方と証明の方法は [docs/MAKING-LEVELS.md](../../MAKING-LEVELS.md)（英語）にあります。

### ポータルのある問題

ポータルは盤の中の2つの輪です。一方に入った線は、同じ向きのままもう一方から出てきて、どちらの輪も線が埋めるマスになります。2つめの問題の一式はポータルのある盤でできています。5×5 から 10×10、12×12、15×15 に各32問あり、16問ずつの2つのまとまりで、ほかと同じようにまとまりごとに開き、その一式の中で1から番号を付けます。問題を1つの番号で保存する記録では、ポータルの問題は `levelSeed("portals", n)` で保存します。レイアウトのコードでのポータルの書き方、`checkTsunagiAnswer` が守るルール、受け付けないレイアウトは [docs/PORTALS.md](../../PORTALS.md)（英語）にあります。

### 今日の問題

```ts
import { dailyTsunagiLevel, tsunagiDay } from "@johnmorrisdotca/tsunagi";

dailyTsunagiLevel(7, new Date());      // a level number, 1 to 256: today's at 7×7
dailyTsunagiLevel(7, "2026-10-01");    // the same level for that day, from its text
tsunagiDay(new Date());                // "2026-10-01": the day, counted in UTC
```

問題は固定なので、今日の問題にはシードもサーバーもいりません。日付と大きさだけで決まる副作用のない関数で、どの機械でも全員同じになるので、2人がタイムを比べられます。日付は UTC で数えるので、世界中で同じ瞬間に切り替わります。大きさごとに別の問題で、どの大きさも、同じ問題がもう一度出る前にすべての問題が一度ずつ出ます（その大きさの問題数の日数です）。どのまとまりを開いたかは関係なく、今日の問題は誰でも遊べます。デモの **Today** ボタンで開きます。
