import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "One star. I paid $28 for a sourdough kit and six minutes later $7 for a loaf, the fastest bake I have funded.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
