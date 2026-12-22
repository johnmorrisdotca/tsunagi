---
title: Accessibility
section: explanation
order: 27
description: What the board does for screen readers, colour vision, touch, motion and keyboard.
---

## Accessibility

- **A screen reader hears the board.** The drawing is a group with a label (the size, or the label you give it), and each marble, bridge, waypoint and portal is an image with its own label naming its pair and where it is. Row and column marks are for sighted use and are hidden from a screen reader. The words are in English, Japanese and French (`language`), and follow the page's `lang`.
- **Progress is announced.** Under the playable board, the progress line, the message line and the line that says what Check found are live regions, so a change in them is spoken without moving focus.
- **Colour is never the only way to tell pairs apart.** `marks: "numbers"` puts each pair's number on its marbles; there is a colour-blind colour set; and every pair also has its own cells washed in its colour, so a line is told by where it goes as well as what it is called. Contrast follows the board you choose, and the plain `paper` board follows the device's light or dark setting.
- **Touch and pointer.** Buttons and chips are at least 44 px high, and the board has `touch-action: none`, so a finger drawing a line never scrolls the page. A line is drawn by pointer events, captured on the press, so a drag that leaves the board still ends. Ctrl or Cmd with Z undoes.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, nothing in the drawing moves. The drawing cannot be selected, dragged or double-tapped into a selection.
- **Keyboard.** Tab to the board, move with the arrow keys, and press Enter or Space on a marble to start a line. Arrow keys draw; Enter or Space finishes, and Escape cancels. Q and E reach the extra neighbours on hexagon boards. The cursor follows a line through portals and stays visible while zoomed. Row and column are announced.
