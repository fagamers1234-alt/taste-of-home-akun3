// Taste of Home: One Line, One Trick — entry for
// make.fun competition u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4
//
// Writes ONE line (1-200 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: Sunday roast potatoes, and the one trick that makes them taste
// like home — parboil, shake the pot until the edges fluff, roast in goose
// fat. The crunch is the punchline: loud enough that the neighbours know
// dinner is ready. (157 characters: named dish + one specific, doable trick
// + a mouth-watering, funny landing.)
const ENTRY =
  "Sunday roast potatoes: parboil them, shake the pot until the edges fluff, then roast in goose fat. The crunch is so loud the neighbours know dinner is ready.";

// Gate validation BEFORE writing: 1-200 chars, a single line with no
// \n or \r, not whitespace-only, no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and re-check EVERY gate on the
// written content itself: length, single line, not whitespace-only, and
// no leading/trailing spaces.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
if (written.length < 1 || written.length > 200) {
  throw new Error("verification failed: entry.txt length out of 1-200");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("verification failed: entry.txt is not a single line");
}
if (written.trim().length === 0) {
  throw new Error("verification failed: entry.txt is whitespace-only");
}
if (written !== written.trim()) {
  throw new Error("verification failed: entry.txt has leading or trailing spaces");
}
console.log(`Wrote ${written.length} characters to ${outPath}`);
