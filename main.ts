// Final boss name entry for make.fun — "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d)
//
// First pass: a shortlist of original names was weighed against the judge
// brief (epic when spoken aloud, memorable, hints at scale/power/menace
// without explaining, fresh — no dark/shadow/doom blends):
//   "Anathema"      — menacing, but no scale hint and easy to misremember.
//   "The Dirge"     — punchy, but one-note grim.
//   "The Ninth Silence" — poetic, but menace is too soft.
//   "The Unmaking"  — strong scale hint, but reads like a process, not a being.
// Second pass (thinking_revised): "The Hollow Sun" wins — a concrete,
// repeatable image. A sun gives cosmic scale; "hollow" makes it wrong, a
// dead shell wearing a star's shape. Three beats when spoken aloud, menace
// without explanation, and not a familiar fantasy/sci-fi blend.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The Hollow Sun";

// The judge gate rejects names over 60 chars. Fail loudly here instead
// of silently shipping an entry the gate would drop.
const MAX_NAME_LENGTH = 60;
if (ENTRY.length === 0 || ENTRY.length > MAX_NAME_LENGTH) {
  throw new Error(
    `Invalid final boss name: ${ENTRY.length} chars (must be 1–${MAX_NAME_LENGTH})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
