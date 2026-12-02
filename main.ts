import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
const entry = "I rang at seven; he negotiated three snoozes, declared a ceasefire, and slept through the treaty.";

const output = `${entry}\n`;

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, output, "utf8");
chmodSync(outFile, 0o644);
