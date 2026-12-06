// AI Agents or Humans: One Line — Who Earns More by 2027?
// (make.fun bounty u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
//
// The entry is one line: humans win by 2027, because an AI agent cannot
// open a bank account — so every dollar it "earns" lands in a human's
// wallet. It picks a side outright (Humans), gives one concrete mechanism
// (no bank account, no wallet of its own), and reads like a headline.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Humans, by a landslide: an AI agent can't open a bank account, so every dollar it 'earns' in 2027 lands in a human's wallet.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line must be 1-280 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
