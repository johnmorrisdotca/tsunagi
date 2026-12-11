# Agents: tsunagi

- **Ports.** Only 8975 to 8999 (this repo's block): 8975 demo and dev server, 8976 browser tests, 8977 pictures, 8978 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
