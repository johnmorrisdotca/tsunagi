/**
 * Kinds of level: `@johnmorrisdotca/tsunagi/tags`. A level's tags are read from its layout code and its difficulty
 * mark, so the level data holds nothing extra and level numbers stay as they are.
 */

import { inHex } from "./code.ts";
import { decodeLayout } from "./code-decode.ts";
import { CELL_BLOCKED } from "./code-letters.ts";
import { challengesOf, tsunagiMarks } from "./ladder.ts";
import type { Challenge } from "./ladder.types.ts";
import { TSUNAGI_PORTAL_SIZES, TSUNAGI_SIZES, type TsunagiSet } from "./levelCounts.ts";
import { loadTsunagiLevels } from "./levels.ts";

/**
 * The id of a tag.
 *
 * @example
 * ```ts
 * import type { TsunagiTagId } from "@johnmorrisdotca/tsunagi/tags";
 *
 * const tag: TsunagiTagId = "portal";
 * console.log(tag);
 * ```
 */
export type TsunagiTagId =
  | "pair-connection"
  | "square-grid"
  | "hex-grid"
  | "large-board"
  | "bridge"
  | "wall"
  | "blocked-cell"
  | "waypoint"
  | "portal"
  | "wrap"
  | "explosion"
  | "stroke-limit"
  | "few-lines"
  | "easy"
  | "medium"
  | "hard";

type TagLanguage = "en" | "ja" | "fr";

/**
 * One tag: its names and other search words by language, and the Japanese reading.
 *
 * @example
 * ```ts
 * import { TSUNAGI_TAGS, type TsunagiTag } from "@johnmorrisdotca/tsunagi/tags";
 *
 * const portal: TsunagiTag = TSUNAGI_TAGS.find((tag) => tag.id === "portal")!;
 * console.log(portal.names.ja); // ワープ
 * ```
 */
export type TsunagiTag = {
  id: TsunagiTagId;
  /** The reading of the Japanese name, in hiragana. */
  reading: string;
  names: Readonly<Record<TagLanguage, string>>;
  search: Readonly<Record<TagLanguage, readonly string[]>>;
};

/** Each language's words: the name first, then other words. */
const define = (id: TsunagiTagId, reading: string, en: string, ja: string, fr: string): TsunagiTag => {
  const [e, j, f] = [en, ja, fr].map((text) => text.split("|")) as [string[], string[], string[]];
  return {
    id,
    reading,
    names: { en: e[0]!, ja: j[0]!, fr: f[0]! },
    search: { en: e.slice(1), ja: j.slice(1), fr: f.slice(1) },
  };
};

/**
 * The vocabulary.
 *
 * @example
 * ```ts
 * import { TSUNAGI_TAGS } from "@johnmorrisdotca/tsunagi/tags";
 *
 * console.log(TSUNAGI_TAGS.find((tag) => tag.id === "bridge")?.names.fr); // "Ponts"
 * ```
 */
export const TSUNAGI_TAGS: readonly TsunagiTag[] = [
  define(
    "pair-connection",
    "ぺあつなぎ",
    "Pair connection|connect the pairs|line puzzle",
    "ペアつなぎ|線つなぎ|せんつなぎ|点つなぎパズル",
    "Relier les paires|puzzle de lignes|casse-tête de lignes",
  ),
  define(
    "square-grid",
    "しかくいばん",
    "Square grid|square board",
    "四角い盤|四角形|しかくけい|正方形",
    "Grille carrée",
  ),
  define(
    "hex-grid",
    "ろっかっけい",
    "Hexagon|hex grid|hexagonal board",
    "六角形|ハチの巣|はちのす|ヘックス",
    "Hexagone|grille hexagonale",
  ),
  define("large-board", "おおきいばん", "Large board|big board|big puzzle", "大きい盤|大型|おおがた", "Grande grille"),
  define("bridge", "はし", "Bridges|bridge puzzles", "橋|橋あり|はしあり|立体交差", "Ponts|pont"),
  define("wall", "かべ", "Walls|wall puzzles", "壁|壁あり|かべあり|仕切り", "Murs|mur"),
  define(
    "blocked-cell",
    "ふさがれたます",
    "Blocked cells|blocked cell|holes",
    "ふさがれたマス|使えないマス|つかえないます",
    "Cases bloquées",
  ),
  define(
    "waypoint",
    "ちゅうけいてん",
    "Waypoints|waypoint|checkpoints",
    "中継点|中継点あり|通過点|つうかてん",
    "Points de passage|étapes",
  ),
  define(
    "portal",
    "わーぷ",
    "Portals|portal|warps|teleport",
    "ワープ|ポータル|ポータル付き|ぽーたるつき|ワープあり",
    "Portails|portail",
  ),
  define(
    "wrap",
    "めぐるばん",
    "Wrap|wraparound|torus",
    "巡る盤|端がつながる盤|はしがつながるばん|ループする盤",
    "Bords reliés|tore",
  ),
  define("explosion", "ばくはつ", "Explosions|explosion", "爆発|爆弾|ばくだん", "Explosions"),
  define(
    "stroke-limit",
    "ひっすうのせいげん",
    "Stroke limit|limited strokes|move limit",
    "筆数の制限|筆数制限|手数制限|てかずせいげん",
    "Traits limités|limite de traits",
  ),
  define(
    "few-lines",
    "せんがすくないばん",
    "Few lines|sparse|long lines",
    "線が少ない盤|長い線|ながいせん",
    "Peu de lignes",
  ),
  define("easy", "やさしい", "Easy|beginner", "易しい|簡単|かんたん|初級|しょきゅう", "Facile"),
  define("medium", "ふつう", "Medium|intermediate", "普通|中級|ちゅうきゅう", "Moyen"),
  define("hard", "むずかしい", "Hard|difficult|expert", "難しい|上級|じょうきゅう", "Difficile"),
];

const CHALLENGE_TAGS: Record<Exclude<Challenge, "walls" | "hexagon">, TsunagiTagId> = {
  bridges: "bridge",
  waypoints: "waypoint",
  wrap: "wrap",
  portals: "portal",
  explosions: "explosion",
  strokes: "stroke-limit",
  sparse: "few-lines",
};

/**
 * The tags of one board, sorted. Without a `mark` (a board that is no level) there is no difficulty tag.
 *
 * @param layout - The board's layout code.
 * @param size - The number of cells on each side of the board.
 * @param mark - The level's difficulty mark, 1 to 5 (`tsunagiMarks`).
 * @returns The tags, or an empty list for a string that is not a layout.
 * @example
 * ```ts
 * import { tsunagiLayoutTags } from "@johnmorrisdotca/tsunagi/tags";
 * import { TSUNAGI_4 } from "@johnmorrisdotca/tsunagi/levels-4";
 *
 * console.log(tsunagiLayoutTags(TSUNAGI_4[0][0], 4, 1)); // ["easy", "pair-connection", "square-grid"]
 * ```
 */
export function tsunagiLayoutTags(layout: string, size: number, mark?: number | null): TsunagiTagId[] {
  const board = decodeLayout(layout, size);
  if (board === null) return [];
  const tags: TsunagiTagId[] = ["pair-connection", board.hex ? "hex-grid" : "square-grid"];
  for (const challenge of challengesOf(layout))
    if (challenge !== "walls" && challenge !== "hexagon") tags.push(CHALLENGE_TAGS[challenge]);
  if (board.walls.size > 0) tags.push("wall");
  if (
    board.cells.some(
      (cell, at) =>
        cell === CELL_BLOCKED && (board.off !== undefined ? !board.off.has(at) : !board.hex || inHex(size, at)),
    )
  )
    tags.push("blocked-cell");
  if (size >= 10) tags.push("large-board");
  if (mark) tags.push(mark <= 2 ? "easy" : mark === 3 ? "medium" : "hard");
  return tags.sort();
}

// Case, width, Latin accents, katakana and punctuation do not matter. Kana voicing marks are kept.
const fold = (text: string): string =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const terms = new Map<string, TsunagiTagId>();
for (const tag of TSUNAGI_TAGS) {
  const words = [tag.id, tag.reading, ...Object.values(tag.names), ...Object.values(tag.search).flat()];
  for (const word of words) terms.set(fold(word), tag.id);
}

/**
 * The tags a phrase names. The longest run of words that names a tag is one of them.
 *
 * @param text - Names or search words of tags, in English, Japanese or French.
 * @returns The tags, or null when any word names none, or the text holds no word.
 * @example
 * ```ts
 * import { tsunagiTagsMatching } from "@johnmorrisdotca/tsunagi/tags";
 *
 * console.log(tsunagiTagsMatching("hard wall puzzles")); // ["hard", "wall"]
 * console.log(tsunagiTagsMatching("ポータル付き")); // ["portal"]
 * ```
 */
export function tsunagiTagsMatching(text: string): TsunagiTagId[] | null {
  const words = fold(text).split(" ");
  const found: TsunagiTagId[] = [];
  for (let at = 0; at < words.length; ) {
    let end = words.length;
    while (end > at && !terms.has(words.slice(at, end).join(" "))) end -= 1;
    if (end === at) return null;
    found.push(terms.get(words.slice(at, end).join(" "))!);
    at = end;
  }
  return found;
}

/**
 * One level a search found.
 *
 * @example
 * ```ts
 * import { findTsunagiLevels, type TsunagiLevelHit } from "@johnmorrisdotca/tsunagi/tags";
 *
 * const [first]: TsunagiLevelHit[] = await findTsunagiLevels("bridges", { size: 7 });
 * console.log(first?.size, first?.level);
 * ```
 */
export type TsunagiLevelHit = { size: number; level: number; set: TsunagiSet; tags: TsunagiTagId[] };

/**
 * What `findTsunagiLevels` may be asked.
 *
 * @example
 * ```ts
 * import { findTsunagiLevels, type FindTsunagiOptions } from "@johnmorrisdotca/tsunagi/tags";
 *
 * const options: FindTsunagiOptions = { size: 5, set: "portals" };
 * console.log((await findTsunagiLevels("", { ...options, tag: "portal" })).length); // 32
 * ```
 */
export type FindTsunagiOptions = {
  /** Keep levels with any of these tags. With blank text, every level that has one. */
  tag?: TsunagiTagId | readonly TsunagiTagId[];
  /** One size only, which loads that size alone. */
  size?: number;
  /** One set only: both when left out. */
  set?: TsunagiSet;
};

/**
 * Levels by kind. Every tag the text names must be on the level. The sizes searched are loaded, all of them unless
 * `size` names one.
 *
 * @param text - Tag names or search words. Blank text browses with `tag`.
 * @param options - Tags, size and set.
 * @returns The levels, the first set before the portals, by size and level number.
 * @example
 * ```ts
 * import { findTsunagiLevels } from "@johnmorrisdotca/tsunagi/tags";
 *
 * const found = await findTsunagiLevels("橋", { size: 7 });
 * console.log(found.every((level) => level.tags.includes("bridge"))); // true
 * ```
 */
export async function findTsunagiLevels(text: string, options: FindTsunagiOptions = {}): Promise<TsunagiLevelHit[]> {
  const any = typeof options.tag === "string" ? [options.tag] : options.tag;
  const blank = text.trim() === "";
  const all = blank ? (any === undefined ? null : []) : tsunagiTagsMatching(text);
  if (all === null) return [];
  const found: TsunagiLevelHit[] = [];
  for (const set of options.set === undefined ? (["classic", "portals"] as const) : [options.set]) {
    const sizes: readonly number[] = set === "portals" ? TSUNAGI_PORTAL_SIZES : TSUNAGI_SIZES;
    for (const size of sizes) {
      if (options.size !== undefined && size !== options.size) continue;
      const rows = await loadTsunagiLevels(size, set);
      rows.forEach(([layout], at) => {
        const tags = tsunagiLayoutTags(layout, size, tsunagiMarks(size, at + 1, set));
        if (all.every((id) => tags.includes(id)) && (any === undefined || any.some((id) => tags.includes(id))))
          found.push({ size, level: at + 1, set, tags });
      });
    }
  }
  return found;
}
