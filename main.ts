// Alarm clock text after the fifth snooze, under 140 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const text = "At the fifth snooze, my alarm stopped sounding like a clock and started sounding like a disappointed parent saying my full name.";
if (text.length >= 140) throw new Error("snooze text must stay under 140");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
console.log("snooze text written:", text.length, "chars");
