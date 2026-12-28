// The "How to play" tab: the rules, each with a real level drawn by the package.
import { drawTsunagi } from "../dist/draw-entry.js";
import { decodeLayout, linesOfAnswer } from "../dist/index.js";
import { loadTsunagiLevels } from "../dist/levels.js";

const STEPS = [
  { joined: 0, en: "Every marble has one partner.", ja: "どの玉にも、相手の玉がひとつあります。" },
  {
    joined: 2,
    en: "Join each pair with a line. Lines never cross.",
    ja: "同じ組の玉を線でつなぎます。線は交差できません。",
  },
  {
    joined: Number.POSITIVE_INFINITY,
    en: "When every pair is joined, every cell is filled.",
    ja: "すべての組をつなぐと、すべてのマスが埋まります。",
  },
];

const TWISTS = [
  { size: 4, level: 47, en: ["Walls", "No line passes a wall."], ja: ["壁", "壁は通り抜けられません。"] },
  {
    size: 4,
    level: 31,
    en: ["Bridges", "One line crosses over, another goes under."],
    ja: ["橋", "1本は上を渡り、もう1本は下をくぐります。"],
  },
  {
    size: 4,
    level: 63,
    en: ["Waypoints", "The pair's own line must pass through."],
    ja: ["中継点", "その組の線が、必ず通るマスです。"],
  },
  {
    size: 4,
    level: 79,
    en: ["Wrap", "Leave one side and come back on the other."],
    ja: ["巡る盤", "端から出た線は、反対側から戻ってきます。"],
  },
  {
    size: 5,
    level: 1,
    set: "portals",
    en: ["Portals", "Go into one ring and come out of the other."],
    ja: ["ワープ", "一方の輪に入ると、もう一方の輪から出ます。"],
  },
  {
    size: 5,
    level: 127,
    en: ["Hexagons", "Six ways to go from every cell."],
    ja: ["六角形", "どのマスからも、6方向に進めます。"],
  },
];

const HOW = [
  ["Draw", "Press a marble and drag to its partner.", "線を引く", "玉を押したまま、相手の玉までなぞります。"],
  ["Shorten", "Drag back along a line, cell by cell.", "線を縮める", "線の上を、1マスずつ引き返します。"],
  ["Clear", "Tap a marble to remove its line.", "線を消す", "玉をタップすると、その線が消えます。"],
  [
    "Cut",
    "Drag a line into another to cut it back.",
    "線を切る",
    "ほかの線にぶつけると、ぶつけられた線が短くなります。",
  ],
];

const both = (tag, en, ja) => `<${tag} data-text-en="${en}" data-text-ja="${ja}">${en}</${tag}>`;

async function board({ size, level, set = "classic", joined = Number.POSITIVE_INFINITY, label, labelJa, id }) {
  const [givens, answer] = (await loadTsunagiLevels(size, set))[level - 1];
  const layout = decodeLayout(givens, size);
  const lines = linesOfAnswer(layout, answer).map((line, pair) => (pair < joined ? line : []));
  const picture = drawTsunagi(layout, { lines, fill: "lines", board: "paper", label, id });
  return picture.replace("<svg ", `<svg data-label-en="${label}" data-label-ja="${labelJa}" `);
}

export async function howToPlay() {
  const steps = await Promise.all(
    STEPS.map(
      async (step, at) =>
        `<li>${await board({ size: 5, level: 3, joined: step.joined, label: step.en, labelJa: step.ja, id: `how-step-${at}` })}${both("p", step.en, step.ja)}</li>`,
    ),
  );
  const twists = await Promise.all(
    TWISTS.map(
      async (one, at) =>
        `<li>${await board({ ...one, label: one.en[0], labelJa: one.ja[0], id: `how-twist-${at}` })}<div>${both("h3", one.en[0], one.ja[0])}${both("p", one.en[1], one.ja[1])}</div></li>`,
    ),
  );
  const moves = HOW.map(([en, enText, ja, jaText]) => `<div>${both("dt", en, ja)}${both("dd", enText, jaText)}</div>`);
  return `${both("h2", "The rules", "ルール")}
      <ol class="how-steps">${steps.join("")}</ol>
      ${both("h2", "Drawing lines", "線の引き方")}
      <dl class="how-moves">${moves.join("")}</dl>
      ${both("h2", "Later levels add a twist", "レベルが進むと出てくる仕掛け")}
      <ul class="how-twists">${twists.join("")}</ul>`;
}
