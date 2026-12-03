// Seven-Day Desk-Break Plan
// Entry v1 (first draft): writes one seven-day desk-break plan to /output/entry.txt.
// Deterministic: no network, no randomness, same bytes every run.
//
// Plan outline (drafted from the brief before coding):
// - One routine per day, each 5 minutes or less, no equipment, at the desk.
// - Day 1 neck & shoulders, Day 2 eyes & posture, Day 3 back,
//   Day 4 hands & wrists, Day 5 breathing reset, Day 6 hips & legs,
//   Day 7 full reset repeating Days 2, 1 and 5.
// Entry v2 (revision pass): clarified jargon for beginners — "chin tucks,
// pull chin back" and "palms together, press down gently" replace the bare
// terms; trimmed Day 7 to a short cross-reference to stay under 1000 chars.
// Re-checked: 7 distinct days, each with exact moves, holds/reps and a time
// of day; safety wording kept; stretches + eye rest + posture + breathing
// all covered; every routine fits in 5 minutes.
// - Specificity: every day names exact moves, holds/reps, and a time of day.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const LINES: string[] = [
  "Seven-Day Desk-Break Plan: 5 minutes a day, at your desk, no equipment. Move slowly, never force a stretch; stop if anything hurts.",
  "Day 1 - Neck & shoulders (10:00): chin tucks, pull chin back, x8; ear to shoulder, 15 sec each side; shoulder rolls x10 each way.",
  "Day 2 - Eyes & posture (11:00): look 20 ft away, 20 sec x3; blink slowly x10; sit tall, squeeze shoulder blades 5 sec x5.",
  "Day 3 - Back (14:00): seated twist, hold 15 sec each side; arch and round your back x5; stand, hands on hips, lean back gently 5 sec x3.",
  "Day 4 - Hands & wrists (10:30): wrist circles x10 each way; palms together, press down gently, hold 15 sec; spread fingers, hold 5 sec x5.",
  "Day 5 - Breathing reset (15:00): breathe in 4 sec, out 6 sec x6; drop shoulders on each exhale; unclench your jaw.",
  "Day 6 - Hips & legs (11:30): seated march x10 each leg; ankle circles x10 each way; stand, hold chair, calf raises x10.",
  "Day 7 - Full reset (16:00): repeat Days 2, 1 and 5, 1 minute each; arms overhead, hold 15 sec.",
];

const ENTRY = LINES.join("\n");

// Gate limits from the competition rules: /output/entry.txt must be UTF-8
// text of 1 to 1000 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 999 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate (1-1000 chars): got ${ENTRY.length}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, so the file the program itself
// created must be world-readable (0644) whatever the sandbox umask is.
// Only the file is chmodded — never the output directory itself.
chmodSync(outFile, 0o644);
