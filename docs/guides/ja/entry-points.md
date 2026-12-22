---
title: エントリーポイントと最初の呼び出し
section: explanation
order: 24
description: すべての import 先と、最初に覚える関数です。
---

## エントリーポイントと最初の呼び出し

### エントリーポイント

役割ごとに別のエントリーになっているので、ページは使うものだけを読み込みます。どれもサーバーで読み込んで安全です。

| import 先 | 内容 |
| --- | --- |
| `@johnmorrisdotca/tsunagi` | ルール、ソルバー、生成器、問題の数、`game.ts` の副作用のない遊びの関数。盤のデータ、描画、ページ以外のすべてです |
| `@johnmorrisdotca/tsunagi/draw` | `drawTsunagi` などの SVG の文字列での描画、色の組、盤の種類、スタイル、図の中の位置。ページは不要です |
| `@johnmorrisdotca/tsunagi/play` | `mountTsunagi`：任意の要素で、タッチ、マウス、キーボードで問題を遊びます。ボタン、言葉、拡大の操作、イベント付きです |
| `@johnmorrisdotca/tsunagi/element` | `<tsunagi-board>` のもとになる `TsunagiBoard` クラス。拡張したり、別の名前で定義したりできます |
| `@johnmorrisdotca/tsunagi/element/define` | 読み込むと、ページに `<tsunagi-board>` を定義します |
| `@johnmorrisdotca/tsunagi/levels` | `loadTsunagiLevels(size, set)`、`loadEveryTsunagiLevel()`、`tsunagiLevelsOf(size, set)`、`tsunagiLevelOf(size, layout, set)`。大きさごとのデータは読み込むときにだけ取得します |
| `@johnmorrisdotca/tsunagi/tags` | `findTsunagiLevels`：種類で問題を探します（[docs/TAGS.md](../../TAGS.md)、英語） |
| `@johnmorrisdotca/tsunagi/levels-4` … `/levels-15`, `/levels-20`, `/levels-25`, `/levels-30` | 1つの大きさの問題 `TSUNAGI_4` … `TSUNAGI_30`。`[layout, answer]` の組です |
| `@johnmorrisdotca/tsunagi/levels-portals` | ポータルのある問題 `TSUNAGI_PORTAL_LEVELS`。すべての大きさが1つのエントリーにあります |
| `@johnmorrisdotca/tsunagi/layouts` | 解答なしのすべての問題の盤 `TSUNAGI_LAYOUTS` と `TSUNAGI_PORTAL_LAYOUTS`（大きさごと、問題順）。解けたかを確認するサーバーや、誰がどの問題を解いたかを一覧にするサーバー向けで、問題の約3分の1のバイト数です |
| `@johnmorrisdotca/tsunagi/marks` | `TSUNAGI_MARKS`（各問題の1から5）、`TSUNAGI_ROLES`（仕掛けのある問題の、まとまりの中の役割）、`TSUNAGI_PORTAL_MARKS` |
| `@johnmorrisdotca/tsunagi/renumbered` | 2026-09-26 に問題の番号を振り直したときに、古い問題がどこへ移ったか。番号で解答を保存していた人向けです |

### 最初に覚える呼び出し

| 公開しているもの | 働き |
| --- | --- |
| `decodeLayout(code, size)`, `encodeLayout(cells, walls, more)` | レイアウトのコードと、それが表す `LinkLayout`：玉（`ends`）、マス、壁、中継点、端がつながる盤、ポータル、六角形 |
| `checkTsunagiAnswer(size, layout, answer)` | 解答がルールどおりにすべての組をつないでいるかを O(cells) で調べ、`{ ok: true }` か、最初の理由を返します |
| `noLines`, `pressAt`, `dragTo`, `dragThrough`, `dragFinger`, `letGo` | 指の操作と同じように描きます。それぞれ今までの線を受け取り、新しい線を返します。`dragFinger` は、ポータルを通った線の端の先に指の `Reach` を保ちます |
| `joined`, `allJoined`, `unjoinedPairs`, `filled`, `ownersOf` | 今までに引いた線がどうなっているか |
| `encodeLines`, `decodeLines` | 描きかけの線をコードにして、ゲームを保存し、続きから遊びます |
| `countSolutions(layout, limit, budget)` | `limit` まで、探索の手数の `budget`（13×13 以上では行き止まりの数）の範囲で解を数え、1つを返します |
| `challengesOf`, `isTwist`, `twistRole`, `tsunagiMarks` | レイアウトがプレーヤーに求めることと、問題の評価 |
| `newTsunagiGame`, `pressGame`, `dragGame`, `liftGame`, `undoGame`, `restartGame`, `checkGame`, `cheatGame` | 副作用のない関数で扱う遊んでいるゲーム：線、筆、元に戻す、爆発、筆数の制限、確認、ヒント。それぞれ新しいゲームを返します |
| `openTsunagiLevels`, `nextTsunagiLevel`, `firstUnsolvedTsunagiLevel`, `tsunagiBand` | どの問題を開けるか、次はどれか、問題が大きさの中のどの3分の1にあるか。最後の引数で一式（`classic` か `portals`）を指定します |
| `dailyTsunagiLevel(size, date)`, `tsunagiDay(date)`, `isTsunagiDay(text)` | 日付だけで決まる、大きさごとの今日の問題。日付は UTC の `YYYY-MM-DD`。文字列が実在する日付かどうかも調べます |

そのほかの呼び出しは、用途ごとに [docs/API-CALLS.md](../../API-CALLS.md)（英語）にあります。どの関数も副作用がなく、新しい値を返し、受け取ったものは変えません。
