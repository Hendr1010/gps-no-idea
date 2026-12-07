// The GPS Has No Idea Where You Are — writes the one line a GPS says out loud
// to a driver who is completely lost, to /output/entry.txt.
// The line is 65 characters: the device lists everything it has lost — signal,
// map — and answers with the one thing it still has in full supply, total
// confidence. The joke is the contrast: a navigation unit with no basis for
// any instruction still issuing one in its calm, helpful register. That angle
// is absent from the field (fake arrivals in cornfields, recalculating, ETA
// stuck, "never been here either" all dominate), and 65 bytes beats almost
// every strong line seen (62-138 chars) on the size tie-break.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have no signal, no map, and no doubts. Turn left in 200 metres.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text on a single
// line, so refuse to write anything that would fail it instead of submitting
// an invalid entry. The line is plain ASCII, so its byte length equals its
// character length (65) — short text also wins the size tie-break.
const GATE_MAX = 200;

if (LINE.length < 1 || LINE.length > GATE_MAX || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-${GATE_MAX}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain a double space");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
