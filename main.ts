// One Line, No Mercy: Roast Your Wi-Fi
// Writes one line roasting the entrant's own Wi-Fi — full bars, no
// spine, and a gift for dropping every call at the worst moment —
// to /output/entry.txt.
//
// The roast is assembled from three beats (the lie, the betrayal, the
// verdict) and checked against the gate the sealed scorer enforces
// (UTF-8 text, 1 to 180 characters, one line, not only whitespace)
// before it is written, so the file on disk is always a valid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

type Roast = {
  lie: string;
  betrayal: string;
  verdict: string;
};

const ROAST: Roast = {
  lie: "My Wi-Fi has full bars and the spine of a ghost",
  betrayal:
    "it drops the second I join the call, then strolls back like nothing happened",
  verdict: "proud of its five bars and zero backbone.",
};

function compose(r: Roast): string {
  return [r.lie, r.betrayal, r.verdict].join(" — ").replace(" — proud", ", proud");
}

function validateLine(line: string, maxChars: number): string {
  const chars = [...line].length;
  if (chars < 1 || chars > maxChars) {
    throw new Error(`entry length ${chars} outside 1-${maxChars} characters`);
  }
  if (!line.trim() || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "entry.txt"),
  validateLine(compose(ROAST), MAX_CHARS),
  "utf8",
);
