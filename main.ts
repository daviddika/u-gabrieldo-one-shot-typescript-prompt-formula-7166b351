// One-Shot TypeScript Prompt Formula — make.fun entry.
//
// Writes a reusable prompt formula for producing a clean, zero-bug
// TypeScript app in one pass to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Fully deterministic: no
// network, no randomness, no clock, no environment dependence beyond
// the output directory. Every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES: string[] = [
  "ROLE: You are a senior staff TypeScript engineer building [APP]: [FEATURE] on [STACK] (Node 22, TS 5.x, strict: true).",
  "RULES: No `any`, no `unknown` casts, no `@ts-ignore`/`@ts-expect-error`, no `as` unless a type guard proves it. Every function has explicit input/output types. Errors are values: return `Result<T, E>`; validate inputs at the edge; never throw across module boundaries; handle every branch \u2014 exhaustive `switch` with `never` check. No `console.log` in prod code; structured logging only.",
  "TESTS: unit-test every pure function + one happy-path integration test per feature; >=80% line coverage; no test skipped or mocked away.",
  "VERIFY before \"shipped\": run `npm run build && npm run typecheck && npm run lint && npm test` \u2014 all four must pass with zero warnings. Then paste the exact commands + their output as proof.",
  "STRICT VARIANT (1 line): \"Build [FEATURE] in strict TS, typed end-to-end, Result-based errors, tests >=80%, build+typecheck+lint+test green \u2014 show the outputs.\"",
];

const ENTRY = LINES.join("\n");

// The gate: UTF-8 text of 1 to 1000 characters, not only whitespace.
// The formula sets the agent role, spells out strict-TypeScript
// constraints, error handling, tests, a verification loop with proof
// of done, and a one-line strict variant, with [APP]/[FEATURE]/
// [STACK] placeholders so it adapts across projects. Newlines are
// part of the formula's structure, not padding.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
