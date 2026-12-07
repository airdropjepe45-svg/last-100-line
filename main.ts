// Deterministic one-line entry writer for make.fun (program/v1).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE = `I'd spend my last $100 on noodles, a bus ticket home, and one lottery ticket — because my last $100 deserves the same terrible plan as all the ones before it.`;
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(target + "/entry.txt", ENTRY_LINE, "utf8");
