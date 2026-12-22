---
title: Development
section: how-to
order: 28
description: The commands for checking, testing and building.
---

## Development

```sh
pnpm install
pnpm check
pnpm lint           # Biome
pnpm test:coverage  # Vitest + V8
pnpm test:package   # pack, install and import it as somebody who installed it would
pnpm exec playwright install chromium webkit
TSUNAGI_TEST_PORT=8976 pnpm test:demo
pnpm site           # build the demo into site/, as the Pages workflow publishes it
pnpm test:frameworks  # the README's React, Vue, Svelte, Angular and plain-page examples, built from the tarball and played (needs the network)
pnpm docs:make      # rewrite docs/strings-ja.md after changing a word of the board
pnpm screenshots:readme  # retake the README's pictures (docs/images) from the built demo, in light and dark
pnpm test:readme    # run every ts and js example in this README against the built package
```

Refresh screenshots in CI's Linux x64 Playwright image. / 画像は CI の Linux x64 Playwright イメージ内で更新します。

```sh
TSUNAGI_TEST_PORT=8976 pnpm test:demo e2e/views.demo.mjs --project=chromium-desk --update-snapshots
```

### The source tree

The whole tree, with a line on each file, is in [docs/ARCHITECTURE.md](../ARCHITECTURE.md): the main entry (`index.ts`) and the codes and rules it exports, the solver and the SAT solver behind it, the generators, the game in play, the drawing, the page, and a data file for each size of levels. Tests sit beside the code they test (`*.test.ts`, one `levels.<size>.test.ts` a size). `scripts/` makes the levels and the twists, builds the demo and its API reference page and checks the package as npm packs it; `demo/` is the playable page, and `e2e/` its browser tests.
