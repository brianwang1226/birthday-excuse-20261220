// Fourteen reminders, a cake bought Tuesday and eaten Thursday:
// the celebration happened early, just without the guest of honor.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I set 14 phone reminders, bought your cake on Tuesday, and ate it Thursday — so technically I celebrated early, just without you.";

const chars = [...line].length;
const oneLine = !/[\r\n]/.test(line) && line.trim() === line;
if (chars < 1 || chars > 200 || !oneLine) {
  throw new Error(`entry is ${chars} chars, outside the 1-200 one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
