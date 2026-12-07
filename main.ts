// What You'd Do With Your Last $100 — make.fun entry (program/v1).
// One deterministic line, written to /output/entry.txt.
// The plan: noodles first, a bus ticket home second, and one lottery
// ticket last — because a last $100 deserves the same terrible plan
// as all the ones before it. No randomness, no clock, no network:
// the same line comes out on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE = `I'd spend my last $100 on noodles, a bus ticket home, and one lottery ticket — because my last $100 deserves the same terrible plan as all the ones before it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY_LINE, "utf8");
