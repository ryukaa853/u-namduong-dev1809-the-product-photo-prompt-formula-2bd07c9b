// Product Photo Prompt Formula: Locked Slots, One Swap — entry program (Node 22, stdlib only).
//
// Reusable fill-in formula (every photographic decision locked as a slot with a paste-ready default) plus one filled example that mirrors it with a single product swap. Under 120 words, under the 780-character gate.
// The program writes exactly that text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "[PRODUCT: ___], [COLOR/MATERIAL: ___], hero shot filling 75% of a square frame, [ANGLE: eye-level three-quarter], [LENS: 85mm, f/8, tack-sharp], [LIGHTING: large softbox upper-left, white fill card right, gentle rim light], [BACKGROUND: seamless warm-white sweep, soft natural shadow], [STYLE: clean premium catalogue, true colors, no props, no text, no hands]. EXAMPLE: matte sage ceramic mug, hero shot filling 75% of a square frame, eye-level three-quarter, 85mm f/8 tack-sharp, large softbox upper-left, white fill card right, gentle rim light, seamless warm-white sweep, soft natural shadow, clean premium catalogue, true colors, no props, no text, no hands.";

// The sealed scorer only accepts 1-780 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 780) {
    throw new Error(`entry line must be 1-780 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
