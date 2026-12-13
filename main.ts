import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I lit her at 3 a.m. eating her roommate's wedding-cake top, whispering 'saving it from freezer burn'; breakfast will blame the fiancé who hasn't proposed yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
