// AI Agents or Humans: One Line — Who Earns More by 2027?
// (make.fun bounty u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
//
// The entry is one line: humans win by 2027, because agents undercut
// each other until their fee equals the compute bill — so an agent's
// profit trends to $0 while the humans who own the chips, the model and
// the customer keep the margin. It picks a side outright (Humans) and
// finishes the argument: where the money goes, not just where it isn't.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Humans: agents undercut each other until their fee equals the compute bill, so an agent's profit trends to $0 while the humans who own the chips, the model and the customer keep the margin.";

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
