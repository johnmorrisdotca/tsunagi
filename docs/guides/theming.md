---
title: Theming
section: explanation
order: 25
description: Every custom property of the drawing and the playable board, with light and dark values.
---

## Theming

Nothing here is branded. The drawing and the playable board are coloured by custom properties, and a page sets only the ones it wants different. The plain `paper` board follows the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` forces one. The other boards (`wood`, `green`, `blue`, `red`, `black`) carry their own colours in both. The marbles' colours are not properties: they are a [colour set](../../README.md#drawing-a-board--盤を描く), or one of your own.

**The drawing** (`drawTsunagi`), custom properties on `.tsunagi`; the dark values are those of the `paper` board:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--tsu-paper` | the top of the board's paper | `#fbf8f1` | `#262a27` |
| `--tsu-paper-deep` | the foot of the paper (the same, unless the board shades) | `#fbf8f1` | `#262a27` |
| `--tsu-frame` | the frame round the board | `#a98954` | `#6b5632` |
| `--tsu-grid` | the thin lines between cells | `#cfc6b2` | `#3f443f` |
| `--tsu-ink` | walls, blocked cells, bridges and the board's rim | `#1f2320` | `#ece8dc` |
| `--tsu-coordinate` | the row numbers and column letters | `#5b3d1c` | `#e8d3b6` |
| `--tsu-shu` | the burst where an explosion took a line out | `#d9381e` | the same |
| `--tsu-good` | a solved board's wash | `#2f7a4f` | the same |
| `--tsu-font` | the numbers' type | the system's own | the same |

**The playable board** (`mountTsunagi` and `<tsunagi-board>`) wears the drawing's properties, and six of its own on `.tsunagi-play`:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--tsp-ink` | text and a pressed button | `#1f2320` | `#ece8dc` |
| `--tsp-muted` | the lines of words under the board | `#6b6f68` | `#a09d93` |
| `--tsp-rule` | borders | `#ddd6c6` | `#3a3d38` |
| `--tsp-surface` | the buttons and chips | `#fbf8f1` | `#1d201e` |
| `--tsp-accent` | a warning in the words under the board | `#b5452c` | `#ff8a6b` |
| `--tsp-good` | the progress line once the level is solved | `#2f7a4f` | `#6fcf97` |

```css
tsunagi-board, .tsunagi, .tsunagi-play { --tsu-ink: #2b2118; --tsp-accent: #8a1c1c; }
```

The demo's own page is the worked example: its green felt and its cloth patches are the family's stylesheet, [`demo/family.css`](../../demo/family.css), which is the same file byte for byte in every sibling's demo, and a test holds it to its hash. The drawing's parts carry classes and data attributes for anything a property cannot reach: see [Drawing a board](../../README.md#drawing-a-board--盤を描く).
