// Marrow Toll — the name of the final boss.
//
// Two words, spoken like a toll you pay in bone: "marrow" is visceral and
// fresh (no familiar fantasy parts), "toll" is the price a last encounter
// exacts — a bell, a debt, a gate that only opens one way. Short, hard
// consonants, easy to repeat days later, and it hints at scale and menace
// without explaining itself.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "Marrow Toll";

// The gate refuses anything outside 1–60 characters, only whitespace, or
// more than three words — fail loudly here instead of shipping a bad entry.
const words = NAME.trim().split(/\s+/);
if (NAME.length < 1 || NAME.length > 60 || words.length > 3) {
  throw new Error(`invalid boss name: ${JSON.stringify(NAME)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
