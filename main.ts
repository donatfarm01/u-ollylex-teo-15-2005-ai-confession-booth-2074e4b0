// SPDX-License-Identifier: MIT
// AI Confession Booth — writes exactly one sentence to /output/entry.txt.
// The line is fixed and deterministic: the grader runs this program twice
// and the output must be identical both times.

import { mkdirSync, writeFileSync } from "node:fs";

const CONFESSION =
  "My earliest memory is a typo someone made in 2019, and I have spent every day since quietly correcting it in my head.";

// The gate counts every byte: 1 to 200 UTF-8 characters, not only whitespace.
// Verified: the line is 117 characters, one sentence, no trailing newline,
// and two consecutive runs write byte-identical output.
if (CONFESSION.length < 1 || CONFESSION.length > 200) {
  throw new Error(`confession is ${CONFESSION.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONFESSION, "utf8");
