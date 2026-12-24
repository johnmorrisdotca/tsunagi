---
title: 見た目の設定
section: explanation
order: 25
description: 図と遊べる盤のすべてのカスタムプロパティと、ライトとダークの値です。
---

## 見た目の設定

ここには固有のブランドはありません。図と遊べる盤の色はカスタムプロパティで決まり、ページは変えたいものだけを指定します。無地の `paper` の盤は、端末のライトとダークの設定に従います。`<html>` の `data-theme="light"` か `"dark"` で固定できます。ほかの盤（`wood`、`green`、`blue`、`red`、`black`）はどちらでも独自の色です。玉の色はプロパティではなく、[色の組](../../../README.md#drawing-a-board--盤を描く)か、自分で作ったものです。

**図**（`drawTsunagi`）の `.tsunagi` のカスタムプロパティ。ダークの値は `paper` の盤のものです。

| プロパティ | 色を付けるもの | ライト | ダーク |
| --- | --- | --- | --- |
| `--tsu-paper` | 盤の紙の上側 | `#fbf8f1` | `#262a27` |
| `--tsu-paper-deep` | 紙の下側（陰影のある盤でなければ同じ） | `#fbf8f1` | `#262a27` |
| `--tsu-frame` | 盤の周りの枠 | `#a98954` | `#6b5632` |
| `--tsu-grid` | マスの間の細い線 | `#cfc6b2` | `#3f443f` |
| `--tsu-ink` | 壁、ふさがれたマス、橋、盤の縁 | `#1f2320` | `#ece8dc` |
| `--tsu-coordinate` | 行の番号と列の文字 | `#5b3d1c` | `#e8d3b6` |
| `--tsu-shu` | 爆発で線が消えたところの光 | `#d9381e` | 同じ |
| `--tsu-good` | 解けた盤の塗り | `#2f7a4f` | 同じ |
| `--tsu-font` | 数字の書体 | システムの書体 | 同じ |

**遊べる盤**（`mountTsunagi` と `<tsunagi-board>`）は、図のプロパティに加えて、`.tsunagi-play` の6つのプロパティを使います。

| プロパティ | 色を付けるもの | ライト | ダーク |
| --- | --- | --- | --- |
| `--tsp-ink` | 文字と押したボタン | `#1f2320` | `#ece8dc` |
| `--tsp-muted` | 盤の下の文章 | `#6b6f68` | `#a09d93` |
| `--tsp-rule` | 枠線 | `#ddd6c6` | `#3a3d38` |
| `--tsp-surface` | ボタンと札 | `#fbf8f1` | `#1d201e` |
| `--tsp-accent` | 盤の下の文章の中の注意 | `#b5452c` | `#ff8a6b` |
| `--tsp-good` | 解けたあとの進み具合の行 | `#2f7a4f` | `#6fcf97` |

```css
tsunagi-board, .tsunagi, .tsunagi-play { --tsu-ink: #2b2118; --tsp-accent: #8a1c1c; }
```

デモのページが実際の例です。緑のフェルトと布の札はファミリーのスタイルシート（[`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui) の `family.css`）で、どのきょうだいのデモでも同じものです。プロパティで変えられない部分には、図の各部品のクラスとデータ属性を使います。[盤を描く](../../../README.md#drawing-a-board--盤を描く)を見てください。
