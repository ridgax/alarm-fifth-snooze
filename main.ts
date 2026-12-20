// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "At the fifth snooze, my alarm stopped sounding like a clock and started sounding like a disappointed parent saying my full name.";
if (LINE.length < 1 || LINE.length > 139 || LINE.includes("\n")) throw new Error("line outside gate");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
