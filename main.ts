import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A warm mirror note: a small sacrifice, a playful debt, no guilt.
const note =
  "Maya, I hid your 6:40 alarm under my pillow so you could sleep in. It woke me twice, so you owe me one kiss and zero guilt.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");
