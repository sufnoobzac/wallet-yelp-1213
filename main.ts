import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "Three stars. She spent $8 on a pastry saver to protect a $3 muffin from me, as if I had teeth.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
