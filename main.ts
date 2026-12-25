// The Funniest One-Line Excuse Your Toaster Gave for Burning Your Breakfast
// (u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076)
// program/v1 — writes exactly one text to /output/entry.txt.
//
// Design (per makefun-winning-patterns):
//   brief  = one line, at most 160 characters, first-person toaster
//            voice, excuse for burning the toast black. Judge weighs
//            concrete detail first, then a petty put-upon voice,
//            then a punchline in the back half; generic loses.
//   field  = blind rounds, board hidden. Visible titles cluster on
//            the crumb tray (16 of 99) — the canonical motif the
//            brief itself names. Per skill section 0 we do not flee
//            the crowded motif; we execute it with one unique
//            detail nobody else's tray has: it is an archive.
//   engine = one scene, one grudge. Months of neglect (since March)
//            turn a full crumb tray into a stored record, so the
//            burnt toast is not a lone accident — it set fire to
//            the collection. Delete "March" or "archive" and the
//            line collapses into the generic tray complaint the
//            whole field is already making.
//   close  = "it lit the archive" — a new fact in the back half,
//            not an echo of the setup: the smoke had fuel with a
//            history, and the owner kept that history.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a read-aloud pass: contractions and one flowing
// sentence with a dash put the punchline squarely in the back half
// and sound like a put-upon appliance, not a written report. The
// uncontracted draft also wasted characters the gate counts.
const LINE =
  "Nobody's emptied my crumb tray since March, so your toast didn't burn alone — it lit the archive.";

// Brief caps, checked programmatically.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`text is ${LINE.length} chars, gate allows 1-160`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}
if (LINE.startsWith('"') || LINE.startsWith("'")) {
  throw new Error("text must not be wrapped in quotation marks");
}

// Guard the engine so a future edit cannot drift generic: the
// neglected tray, the month that dates the neglect, and the archive
// punchline must all survive, in that order, with the punchline in
// the back half of the line as the judge brief asks.
for (const part of ["crumb tray", "since March", "didn't burn alone"]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("it lit the archive.")) {
  throw new Error("text must close on the archive, not an apology");
}
if (LINE.indexOf("it lit the archive") < LINE.length / 2) {
  throw new Error("punchline must land in the back half of the line");
}
if (LINE.indexOf("since March") > LINE.indexOf("it lit the archive")) {
  throw new Error("neglect must be established before the fire");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
