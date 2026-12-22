---
title: 上限
section: explanation
order: 26
description: すべての上限と、コードでの名前です。
---

## 上限

これらはすべてテストで守られていて、名前のあるものは公開しています。

| 項目 | 値 | どこで分かるか |
| --- | --- | --- |
| 大きさ | 4×4 から 30×30（正方形の1辺）：4から15、そして20、25、30。ポータルの問題は 5×5 から 10×10、12×12、15×15 | `TSUNAGI_SIZES`, `TSUNAGI_PORTAL_SIZES` |
| 問題 | 大きさごとに別で、16問ずつのまとまりです | `TSUNAGI_LEVEL_COUNTS`, `TSUNAGI_BLOCK` |
| 盤の組の数 | 82組まで。1組が1文字で、`A` から `Z`、`0` から `9`、`a` から `z`、そして20の記号です。36組以上の盤には中継点がありません | `PAIR_LETTERS`, `CAPITAL_PAIRS` |
| 線の少ない盤 | 多くても1辺の3分の2 | `sparseMost(size)` |
| 数える解の数 | 2まで。「たくさん」を数える手間が「2」より増えないようにしています | `countSolutions` の `limit` 引数 |
| ソルバーの手間 | `budget` を渡さなければ上限はありません。13×13 以上では行き止まりの数、それより小さければ探索の手数です | `countSolutions` と `countSolutionsSat` の `budget` 引数 |
| 使うソルバー | 13×13 より小さければ探索、13×13 以上（とポータルのある盤）は SAT、16×16 以上は2値の組を使います | `SAT_FROM_SIZE`, `SAT_BINARY_FROM_SIZE` |
| 拡大の操作 | 10×10 以上で、3倍まで | `TSUNAGI_ZOOM_FROM`, `TSUNAGI_MOST_ZOOM` |
| 日付 | `YYYY-MM-DD`（UTC で数えます） | `isTsunagiDay` |

生成器は呼ばれたときだけ動きます。確認は探索をしません。盤の大きさに比例する時間で終わります。
