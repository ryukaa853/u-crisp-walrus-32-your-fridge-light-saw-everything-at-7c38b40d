import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I lit her at 3 a.m. eating her roommate's wedding-cake top, whispering 'saving it from freezer burn'; breakfast will blame the fiancé who hasn't proposed yet.";

// Fail loudly instead of writing an entry the gate would reject:
// the line must be a single line of 1-160 characters with no
// leading or trailing space (counted in Unicode code points, so
// accented characters like "é" count as one).
const chars = [...line];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
