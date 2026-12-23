---
title: Limits
section: explanation
order: 26
description: Every limit, and where the code names it.
---

## Limits

All of these are held by tests, and the ones with a name are exported.

| Limit | Value | Where |
| --- | --- | --- |
| Sizes | 4×4 to 30×30, one side of a square: 4 to 15, then 20, 25 and 30; the portal levels at 5×5 to 10×10, 12×12 and 15×15 | `TSUNAGI_SIZES`, `TSUNAGI_PORTAL_SIZES` |
| Levels | each size's own, in blocks of sixteen | `TSUNAGI_LEVEL_COUNTS`, `TSUNAGI_BLOCK` |
| Pairs on a board | eighty-two, one character each: `A` to `Z`, `0` to `9`, `a` to `z`, then twenty marks; a board of thirty-six or more has no waypoints | `PAIR_LETTERS`, `CAPITAL_PAIRS` |
| Boards with a few lines | at most two thirds of the side | `sparseMost(size)` |
| Answers counted | two, so that "many" costs no more than "two" | the `limit` argument of `countSolutions` |
| The solver's work | none unless you give a `budget`; it is dead ends from 13×13 and search steps below | the `budget` argument of `countSolutions` and `countSolutionsSat` |
| Which solver | the search below 13×13, SAT from 13×13 (and for any board with portals), a binary pair from 16×16 | `SAT_FROM_SIZE`, `SAT_BINARY_FROM_SIZE` |
| The zoom pad | from 10×10, up to 3 times | `TSUNAGI_ZOOM_FROM`, `TSUNAGI_MOST_ZOOM` |
| A day | `YYYY-MM-DD`, counted in UTC | `isTsunagiDay` |

A generator runs only when asked. The check never searches: it is linear in the board's size.
