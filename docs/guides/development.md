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
