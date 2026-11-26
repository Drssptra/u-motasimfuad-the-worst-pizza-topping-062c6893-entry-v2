// SPDX-License-Identifier: MIT
// Entry writer for the "Worst Pizza Topping" competition (v2 revision).
// Writes the entry as a single line, under 200 characters, to
// $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing newline.
// The entry text itself is frozen — see ENTRY_PARTS below; do not edit it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, assembled from its clauses so each part stays
// readable on its own. Byte-for-byte identical to the v2 entry text.
const ENTRY_PARTS = [
  "Our new \u2018Sock Drawer\u2019 pizza is topped with one lost sock,",
  "so every slice comes with a side of mystery laundry",
  "and a smell even the dog refuses to investigate.",
];
const ENTRY = ENTRY_PARTS.join(" ");

// Guard: the competition caps the entry at 200 characters.
if (ENTRY.length >= 200) {
  throw new Error(`entry too long: ${ENTRY.length} characters (max 199)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt".replace(/\/entry\.txt$/, "");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
