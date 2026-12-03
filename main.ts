// Entry for make.fun's "Sell a Comb to a Bald Man in One Line" bounty.
// The line itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-199 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (147 chars): a comb sold to a bald man on a lifetime no-tangle
// guarantee — the pitch is sincere, the product genuinely useful as a scalp
// massager and shine buffer, and the joke lands on the hairline's ghost,
// the one customer the comb will never actually serve. Price named ($4),
// reason given (massage + shine), nudge implied (lifetime guarantee).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 199) {
  throw new Error(`entry must be at most 199 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
