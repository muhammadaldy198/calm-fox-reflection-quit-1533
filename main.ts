import { mkdir, writeFile } from "node:fs/promises";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const excuse =
  "Sorry I'm late—my reflection quit this morning, HR made me interview replacements in every shop window, and the only applicant who showed up was me.";

await mkdir(OUTPUT_DIR, { recursive: true });
await writeFile(OUTPUT_FILE, excuse, "utf8");

console.log(`Wrote ${excuse.length} characters to ${OUTPUT_FILE}`);
