import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// One-line excuse for calling in sick (1-160 chars, single line).
const line = "Sorry, I can't come in — I tried to get dressed and my body played the Windows error sound, then refused all further updates.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
