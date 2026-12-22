# Levels by kind

`@johnmorrisdotca/tsunagi/tags` finds levels by what is on the board. A level's tags are read from its layout code and its difficulty mark, so the level data and the level numbers do not change.

```ts
import { findTsunagiLevels, tsunagiTagsMatching } from "@johnmorrisdotca/tsunagi/tags";

console.log(tsunagiTagsMatching("hard wall puzzles")); // ["hard", "wall"]
console.log((await findTsunagiLevels("ポータル付き", { size: 5 })).length); // 32
```

- A phrase must name tags all the way through, in English, Japanese or French; a level needs every tag named.
- `tag` keeps levels with any of the tags given, `size` searches one size (and loads only it), and `set` is `"classic"` or `"portals"`.
- With no `size`, every size is loaded.
- Easy is a mark of 1 or 2, medium 3, hard 4 or 5 (`tsunagiMarks`). A large board is 10×10 or more.

`TSUNAGI_TAGS` lists the tags with their names, search words and Japanese readings. `tsunagiLayoutTags(layout, size, mark)` tags any board.
