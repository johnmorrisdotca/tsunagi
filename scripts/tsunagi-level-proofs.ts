import { createHash } from "node:crypto";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import { checkTsunagiAnswer } from "../src/check.ts";
import { decodeLayout, encodeAnswer } from "../src/code.ts";
import type { LevelRow } from "../src/levelCounts.ts";
import { loadTsunagiLevels, TSUNAGI_SIZES } from "../src/levels.ts";
import { countSolutionsOfLevel, type SolveCount } from "../src/solve.ts";

const fixture = new URL("./level-proofs.data.json", import.meta.url);
const solverSources = [
  "check.ts",
  "code.ts",
  "code-decode.ts",
  "code-encode.ts",
  "code-graph.ts",
  "code-letters.ts",
  "lines.ts",
  "sat.ts",
  "solve.ts",
  "solveSat.ts",
  "steps.ts",
];

function rowHash(rows: readonly LevelRow[]): string {
  return createHash("sha256").update(JSON.stringify(rows)).digest("hex");
}

export function summarizeProofs(size: number, rows: readonly LevelRow[], solves: readonly SolveCount[]) {
  const measures = rows.map(([layout, answer], index) => {
    const solved = solves[index];
    if (
      !solved ||
      solved.gaveUp ||
      solved.count !== 1 ||
      solved.solution === null ||
      encodeAnswer(solved.solution) !== answer ||
      answer.includes(".") ||
      !checkTsunagiAnswer(size, layout, answer).ok
    ) {
      throw new Error(`Level ${size}×${size} #${index + 1} needs a complete proof of its stored answer.`);
    }
    return { nodes: solved.nodes, branches: solved.branches };
  });
  return { rowHash: rowHash(rows), measures };
}

const sourceHashes = Object.fromEntries(
  solverSources.map((source) => {
    const code = readFileSync(new URL(`../src/${source}`, import.meta.url), "utf8").replaceAll("\r\n", "\n");
    return [source, createHash("sha256").update(code).digest("hex")];
  }),
);

type ProofsBySize = Record<number, ReturnType<typeof summarizeProofs>>;

export function writeProofs(sizes: ProofsBySize): void {
  const data = { generatedBy: "scripts/tsunagi-level-proofs.ts", sourceHashes, sizes };
  const temporary = new URL(`./level-proofs.data.json.${process.pid}`, import.meta.url);
  writeFileSync(temporary, `${JSON.stringify(data, null, 2)}\n`);
  renameSync(temporary, fixture);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const previous: { sourceHashes: typeof sourceHashes; sizes: ProofsBySize } | undefined = existsSync(fixture)
    ? JSON.parse(readFileSync(fixture, "utf8"))
    : undefined;
  const reusable = JSON.stringify(previous?.sourceHashes) === JSON.stringify(sourceHashes) ? previous?.sizes : undefined;
  const sizes: ProofsBySize = {};
  for (const size of TSUNAGI_SIZES) {
    const rows = await loadTsunagiLevels(size);
    const cached = reusable?.[size];
    if (cached?.rowHash === rowHash(rows) && cached.measures.length === rows.length) {
      sizes[size] = cached;
      continue;
    }
    const solves = rows.map(([layout, answer], index) => {
      const decoded = decodeLayout(layout, size);
      if (decoded === null) throw new Error(`Level ${size}×${size} #${index + 1} has an invalid layout.`);
      return countSolutionsOfLevel(decoded, answer);
    });
    sizes[size] = summarizeProofs(size, rows, solves);
    console.log(`Proved ${rows.length} levels at ${size}×${size}`);
  }
  writeProofs(sizes);
}
