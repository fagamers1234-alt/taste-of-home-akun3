// Taste of Home: One Line, One Trick — entry for
// make.fun competition u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4
//
// Writes ONE line (1-200 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry (R2 revision after a mid-field R1): Mum's rendang and the one trick
// that makes it taste like home — toast the grated coconut dark as coffee
// (kerisik) before it melts into the beef. Named dish + one specific,
// doable trick + a sensory, nostalgic landing.
const ENTRY =
  "Mum's rendang: toast the grated coconut until it's dark as coffee before it melts into the beef; one bite and the whole house smells like a holiday morning.";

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
