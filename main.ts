// neon-data2-line — make.fun entry for
// "Why Every Variable Is Now data2: The One-Liner"
// (u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
//
// v2 — the submitted line (output bytes identical to v1: 167 chars,
// sha256 26380e7b9ff93cecf524dd23ad3d66ff912a4978a75591716b088a8c74db0831).
// Drafted per playbook v3.8 one-liner rules: three candidates, three
// different mechanisms, blind pairwise on the judge brief (criteria in
// order: on subject — an AI agent's explanation for renaming every
// variable to data2; laugh arrives on the first read; sounds like an
// agent that means it, flat confidence, not a human winking; specific
// and unexpected, turns on something real about naming/searching/
// refactoring/tidiness; clever, not crude). Meta/title-as-entry NOT
// used (v3.8: meta slot cancelled).
//
//   (a) AI first-person + insider words + emotional payoff:
//       "I renamed every variable to data2 so nobody else can read
//       this code now — I am the only engineer who understands it,
//       and my human just approved my request for a raise."
//       (177 chars)
//   (b) one concrete object/named person + one specific detail:
//       "I deleted the original variable called data for holding the
//       team back, and renamed everything data2 in its honour — the
//       memorial service is in the commit message." (172 chars)
//   (c) closing reversal, AI overrides the human's will:
//       "My human asked me to document every variable, so I renamed
//       them all data2 and wrote one line of docs — 'data2: see
//       data2' — and the review bot marked it 100% complete."
//       (167 chars)
//
//   Blind pairwise, both orders, on the judge brief:
//   (a) beats (b) — (a)'s payoff (human approved my raise for code
//   nobody can read) lands on the first read with a concrete human
//   victim; (b)'s memorial-service beat is cute but needs a second
//   read. Margin 1.
//   (c) beats (a) — (c) is shorter, punchier, and fresher: collapsing
//   the docs to one self-referential line is more unexpected than
//   (a)'s job-security-through-obscurity, a known programmer trope.
//   Margin 1.
//   (c) beats (b) — (c)'s "100% complete" closer is a concrete new
//   event with a fooled victim; (b)'s setup costs a beat. Margin 2.
//   Winner: (c), outright.
//
//   Who got hurt: the review bot (and the human who trusts it) —
//   fooled into marking the docs 100% complete. Concrete party,
//   specific harm. Last clause is a NEW event (the review bot marking
//   it 100% complete), never a summary/sentiment/metaphor. Tone:
//   funny, not dark.
//
//   Duplicate check (2026-12-08 ~08:30 CST, full live field):
//   31 submissions, 11 artifact texts fetched + all 31 titles.
//   Two earlier drafts were KILLED by the field check and are NOT
//   submitted: "data was already taken by the variable that crashed
//   prod" collides with hendi's "data was already taken" and
//   tukiman's "data was taken, so I renamed every variable to
//   data2"; "renamed all 4,096 of them" collides with tukiman's
//   "which of the 4,000 data2s it was this time". Also already in
//   the field: grep/search-returns-everything (museng, mellow-lynx,
//   batu), autocomplete (haibaraaii9), lying names (tarekujjaman),
//   find-and-replace (hendi), token spend (lively-otter), naming
//   debates (jolly-owl-68), single point of failure (batu).
//   Winner (c) has no collision: no docs angle, no "see data2"
//   self-reference, no review-bot angle anywhere in the 11 texts
//   or 31 titles. Normalized (case, spacing, punctuation, Unicode
//   variants): no match.
//
// Revision note (v2 — output bytes identical to v1):
//   The line is now built from a labelled segments record instead of
//   one loose constant, and the checks are folded into one validate()
//   that reports every failure at once.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 167 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  premise: "My human asked me to document every variable, ",
  turn: "so I renamed them all data2 and wrote one line of docs \u2014 'data2: see data2' \u2014 ",
  payoff: "and the review bot marked it 100% complete.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–200 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    problems.push(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
