// One-Star Review, Written by the Cat — make.fun entry.
// Node 22+, no dependencies, fully deterministic: writes one fixed,
// freshly written review to /output/entry.txt and validates the gate
// (UTF-8 text, 1–130 characters, not only whitespace) before exiting 0.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const REVIEW =
  "One star. Landlord moved my sunbeam, locked the chair, and served dinner at 6:03 — three minutes late. Eviction notice pending.";

function main(): void {
  // Gate validation, exactly as the sealed scorer states it: UTF-8 text,
  // 1–130 characters, not only whitespace — plus the brief's ~20 words.
  const words = REVIEW.split(/\s+/).filter(Boolean).length;
  if (words < 19 || words > 23) {
    throw new Error(`gate failed: ${words} words, expected about 20`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", REVIEW, "utf8");
  // Re-read and validate the gate exactly as the sealed scorer states it.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written.length < 1 || written.length > 130 || written.trim().length === 0) {
    throw new Error(`gate failed: ${written.length} characters`);
  }
  if (written !== REVIEW) {
    throw new Error("gate failed: written text differs from the review");
  }
}

main();
