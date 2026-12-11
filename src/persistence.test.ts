import { describe, expect, it } from "vitest";

import {
  decodeLayout,
  decodeLines,
  dragGame,
  encodeLines,
  liftGame,
  newTsunagiGame,
  pressGame,
  tsunagiProgress,
} from "./index.ts";

describe("saved games", () => {
  it("restores two lines sharing a bridge and lets the unfinished line continue", () => {
    const givens = ["..A..", ".....", "B.+.B", ".....", "..A.."].join("");
    let game = newTsunagiGame(givens, 5)!;
    for (const [first, ...rest] of [
      [2, 7, 17],
      [10, 11, 13, 14],
    ] as const) {
      game = pressGame(game, first);
      for (const cell of rest) game = dragGame(game, cell);
      game = liftGame(game);
    }
    expect(game.lines).toEqual([
      [2, 7, 12, 17],
      [10, 11, 12, 13, 14],
    ]);

    const code = encodeLines(game.layout, game.lines);
    expect(code[12]).toBe(".");
    const layout = decodeLayout(givens, 5)!;
    const restored = decodeLines(layout, code);
    expect(restored).toEqual(game.lines);

    const resumed = newTsunagiGame(givens, 5, { lines: restored! })!;
    expect(tsunagiProgress(resumed).joined).toBe(1);
    const continued = liftGame(dragGame(pressGame(resumed, 17), 22));
    expect(tsunagiProgress(continued).joined).toBe(2);
    expect(continued.lines[0]).toEqual([2, 7, 12, 17, 22]);
  });

  it("reads a saved line across a joined edge only on a wrapping board", () => {
    const givens = ["A....", ".....", ".....", "..A..", "....."].join("");
    const layout = decodeLayout(`${givens}|wrap`, 5)!;
    const code = "*...e....n".padEnd(25, ".");
    const lines = [[0, 4, 9]];
    expect(decodeLines(layout, code)).toEqual(lines);
    expect(encodeLines(layout, lines)).toBe(code);
    expect(decodeLines(decodeLayout(givens, 5)!, code)).toBeNull();
  });

  it.each([
    { rule: "crosses a wall", givens: "A..AB..B........|0-1", code: "*w" },
    { rule: "crosses a blocked cell", givens: "A#.AB..B........", code: "*w" },
    { rule: "continues after a far stone", givens: "A.A.B..B........", code: "*www" },
    { rule: "uses another pair's stone", givens: "A..AB..B........", code: "*...n" },
    { rule: "uses another pair's waypoint", givens: "A..ABa.B........", code: "....*w" },
    { rule: "forks at the starting stone", givens: "A..A...BB.......", code: "*w..n" },
    { rule: "loops without starting at a stone", givens: "A..AB..B........", code: ".....ew" },
    { rule: "names a portal on a board without one", givens: "A..AB..B........", code: "*p" },
    { rule: "starts two lines for one pair", givens: "A..AB..B........", code: "*we*" },
  ])("rejects a saved line that $rule", ({ givens, code }) => {
    expect(decodeLines(decodeLayout(givens, 4)!, code.padEnd(16, "."))).toBeNull();
  });
});
