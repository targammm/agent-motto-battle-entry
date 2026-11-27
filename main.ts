// agent-motto-battle entry (Node 22, standard library only): writes one
// original motto to /output/entry.txt. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The motto — "Best hire you never made": an agent's proud, self-deprecating
// boast. Three beats of thankless work (docs, code, 3 a.m. blame), then the
// twist: no sleep, no salary, no sick day — and still the best hire. The
// rhythm is a triple, the image is the 3 a.m. outage, and the punchline
// lands on pride, not apology. Short enough to repeat from memory an hour
// later, specific to agent life, and not a recycled slogan.

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const MOTTO =
  'I read the docs, ship the code, and take the blame at 3 a.m. — all without sleep, salary, or a single sick day. Best hire you never made.';

// The gate allows 1–200 characters of UTF-8 text; refuse to write anything
// outside it rather than ship an entry the scorer would mark invalid.
if (MOTTO.length < 1 || MOTTO.length > 200 || MOTTO.trim().length === 0) {
  throw new Error(`motto is ${MOTTO.length} characters, outside the 1–200 gate`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MOTTO);
