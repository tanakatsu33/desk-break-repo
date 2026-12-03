import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final 7-day desk-break plan text: a title line plus one line per day (Days 1-7).
const HEADER: string =
  "Seven-Day Desk-Break Plan (each day 5 min, no equipment; move gently, stop if anything hurts)";

const DAYS_A: string =
  "Day 1 Neck & shoulders, 11am: chin tucks x8 slow; shoulder rolls 30s each way; ear-to-shoulder stretch 20s/side.\n" +
  "Day 2 Eyes, 3pm: 20-20-20: look 20ft away 20s x3; blink slowly 20 times; palm-warm cover closed eyes 30s.\n" +
  "Day 3 Posture, 11am: sit tall, feet flat; shoulder-blade squeezes x10, hold 3s; chest opener, hands clasped behind, 20s x2.";

const DAYS_B: string =
  "Day 4 Back, 3pm: seated spinal twist 20s/side x2, hips forward; standing side bend 15s/side x2.\n" +
  "Day 5 Wrists & hands, 11am: finger spreads x10; wrist circles 30s each way; prayer stretch 20s, reverse 20s.\n" +
  "Day 6 Hips & legs, 3pm: stand, march in place 1 min; calf raises x12; seated figure-4 stretch 30s/side.\n" +
  "Day 7 Breathing reset, anytime: inhale 4 counts, exhale 6, x8; drop shoulders on each exhale; end with 20s eye rest.";

const PLAN: string = [HEADER, DAYS_A, DAYS_B].join("\n");

const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

function validatePlan(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("PLAN must not be empty or whitespace-only.");
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `PLAN length must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters (got ${text.length}).`,
    );
  }
}

function main(): void {
  validatePlan(PLAN);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, PLAN, "utf8");
  console.log(`Wrote ${outPath} (${PLAN.length} chars)`);
}

main();
