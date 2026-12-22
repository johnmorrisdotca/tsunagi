import { describe, expect, it } from "vitest";

import { challengesOf, tsunagiMarks } from "./ladder.ts";
import { TSUNAGI_PORTAL_SIZES, TSUNAGI_SIZES } from "./levelCounts.ts";
import { loadTsunagiLevels } from "./levels.ts";
import { findTsunagiLevels, TSUNAGI_TAGS, tsunagiLayoutTags, tsunagiTagsMatching } from "./tags.ts";

describe("the tags", () => {
  it("have a unique id, a reading, and names in every language", () => {
    expect(new Set(TSUNAGI_TAGS.map((tag) => tag.id)).size).toBe(TSUNAGI_TAGS.length);
    for (const tag of TSUNAGI_TAGS) {
      expect(tag.reading, tag.id).toMatch(/^[ぁ-ゖー]+$/u);
      for (const name of [tag.names.en, tag.names.ja, tag.names.fr]) expect(name, tag.id).toBeTruthy();
    }
  });

  it("are named by their ids, readings, names and search words", () => {
    for (const tag of TSUNAGI_TAGS)
      for (const word of [tag.id, tag.reading, ...Object.values(tag.names), ...Object.values(tag.search).flat()])
        expect(tsunagiTagsMatching(word), `${tag.id}: ${word}`).toEqual([tag.id]);
  });

  it("cover every level, and every tag is used", async () => {
    const used = new Set<string>();
    for (const set of ["classic", "portals"] as const)
      for (const size of set === "classic" ? TSUNAGI_SIZES : TSUNAGI_PORTAL_SIZES)
        for (const [at, [layout]] of (await loadTsunagiLevels(size, set)).entries()) {
          const tags = tsunagiLayoutTags(layout, size, tsunagiMarks(size, at + 1, set));
          expect(tags.length, `${set} ${size} ${at + 1}`).toBeGreaterThan(2);
          expect(tags.includes("portal"), `${set} ${size} ${at + 1}`).toBe(challengesOf(layout).includes("portals"));
          for (const tag of tags) used.add(tag);
        }
    expect(TSUNAGI_TAGS.map((tag) => tag.id).filter((id) => !used.has(id))).toEqual([]);
  });
});

describe("finding levels", () => {
  it("finds by kind in each language, needing every tag named", async () => {
    for (const text of ["bridges", "橋", "はし", "Ponts"]) {
      const found = await findTsunagiLevels(text, { size: 7 });
      expect(found.length, text).toBeGreaterThan(0);
      expect(
        found.every((level) => level.tags.includes("bridge")),
        text,
      ).toBe(true);
    }
    const hard = await findTsunagiLevels("hard wall puzzles", { size: 9 });
    expect(hard.every((level) => level.tags.includes("hard") && level.tags.includes("wall"))).toBe(true);
    expect(await findTsunagiLevels("ポータル付き", { size: 5 })).toHaveLength(32);
  });

  it("filters by any of the tags, and finds nothing for blank or made-up words", async () => {
    expect(await findTsunagiLevels("", { tag: "portal", size: 5 })).toHaveLength(32);
    const either = await findTsunagiLevels("", { tag: ["bridge", "wall"], size: 7, set: "classic" });
    expect(either.every((level) => level.tags.includes("bridge") || level.tags.includes("wall"))).toBe(true);
    expect(await findTsunagiLevels("")).toEqual([]);
    expect(await findTsunagiLevels("!!", { tag: "wall" })).toEqual([]);
    expect(await findTsunagiLevels("zzqxv", { size: 5 })).toEqual([]);
    expect(await findTsunagiLevels("bridges zzqxv", { size: 7 })).toEqual([]);
    expect(tsunagiLayoutTags("nonsense", 5)).toEqual([]);
  });
});
