---
title: Features
section: explanation
order: 20
description: What Tsunagi does, one feature at a time.
---

## Features

- **Levels everybody plays alike.** Thousands of fixed levels from 4×4 to 30×30 (see [Levels](../../README.md#levels--問題)), and a second set of boards with portals, each proved on every build to have exactly one answer, in blocks of sixteen that open one after another. A level keeps its number, so a time on it can be compared with anybody's.
- **A level of the day**, the same for everybody, from the date alone: `dailyTsunagiLevel(size, date)`. No server, no seed.
- **A check a server can trust.** `checkTsunagiAnswer` reads a finished answer in O(cells), with no search, and says the first thing wrong.
- **A solver that counts answers**, and a seeded generator that makes boards with exactly one, with the twists: walls, bridges, waypoints, wrap, portals, hexagons, few lines, explosions and a stroke limit.
- **One generator for every board.** `generateTsunagi(board, random, options)` works on a board as a graph, so `squareBoard` from 3×3 up, `oblongBoard` (wider or taller than it is square), `hexagonBoard` at any radius, `tallHexagonBoard` (a honeycomb a little taller than it is wide, for a phone held upright), `shapedBoard` (any outline) and a board whose edges join are all the same code, with marked warps, bridges and waypoints planted on what it fills. Every board is proved to have one answer by the solver the levels are proved by, in a browser's time; see [Making levels](../MAKING-LEVELS.md#one-generator-for-every-board).
- **Big boards, made by taking clues away.** A 30×30 board with one answer is not found by luck: `reducedCandidate` starts from a filling cut into short lines and joins them while the solver can still prove one answer, so a board comes out with a cheap proof by construction (a median 3 seconds at 20×20, 11 at 25×25 and 25 to 66 at 30×30, on one core of a desk, measured 2026-10-05). 20×20, 25×25 and 30×30 have 64 levels each; see [Making levels](../MAKING-LEVELS.md).
- **A difficulty measure**, so a level has a mark from 1 to 5 and the levels of a size run easiest first.
- **Drawn as SVG text**, in an entry of its own: colours or numbers on the marbles, dots or lines, four colour sets, six boards, bridges drawn as bridges. A server that only checks answers never loads it.
- **Played in any page** by touch, mouse and keyboard, with Undo, Restart, Check, Cheat and the zoom pad a big board needs, as one function call (`mountTsunagi`) or one tag (`<tsunagi-board>`).
- **Games as short strings**: a layout, an answer, a game half drawn, each a code a database column can keep.
- **English, Japanese and French** in the board's words; English and Japanese in the demo.
- **No dependencies**, no network requests, no sound, and nothing stored outside the page it is in.

### What a developer gets

- **Typed results**, with a doc comment on every export. Every function is pure and returns new values.
- **No dependencies.** ES modules, an entry per concern, and `sideEffects` set so that only the define entry has an effect.

## The puzzle

Each letter in a layout is a marble, and each marble has one partner. A line
joins the two, stepping from cell to cell, never crossing another line, and
when every pair is joined every cell is filled. A level has exactly one answer.

- **Walls** between two cells, and **blocked** cells, that no line may pass.
- **Bridges**, crossed straight across by one line and straight down by another.
- **Waypoints**, a cell a pair's own line must pass through.
- **Wrap**, a board whose edges join, so a line leaving one side comes back on the other.
- **Portals**, pairs of rings inside the board: a line that goes into one comes out of the other, going the same way, and both rings are cells it fills. Each portal is gone through by exactly one line, once.
- **Hexagons**, a board of six-sided cells, six ways round.
- **Sparse** boards, with fewer marbles and more room, and **explosions** and **strokes**, a limit on how a board may be drawn.

## Making levels

Levels are found by seeded generators, proved to have exactly one answer, ordered by measured difficulty and written by scripts in `scripts/`, so the same run writes the same files and a level already published keeps its number. The commands, the two ways big boards are made (clues taken away, and a solver that learns from its dead ends), the numbers measured on one core of a desk on 2026-10-05, and what each size takes are in [docs/MAKING-LEVELS.md](../MAKING-LEVELS.md), which opens with the two commands that run it.
