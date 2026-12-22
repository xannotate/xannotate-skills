#!/usr/bin/env node
/**
 * Fails when xannotate-session-start changed since <base> but its
 * `metadata.version` in SKILL.md did not go up. The Annotate app compares
 * each user's installed copy with the version published here, so a change
 * without a higher version never reaches existing users.
 *
 *   node scripts/check-skill-version.mjs <base-commit>
 */
import { execFileSync } from "node:child_process";

const SKILL_DIR = "xannotate-session-start";
const SKILL_FILE = `${SKILL_DIR}/SKILL.md`;
const base = process.argv[2];
if (!base || /^0+$/.test(base)) {
  console.log("No base commit to compare with: skipped.");
  process.exit(0);
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

/** Same reading as the app: a whole number under metadata:, 0 when absent. */
function skillVersion(raw) {
  const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(raw);
  if (!frontmatter) return null;
  const metadata = /^metadata:[ \t]*\r?\n((?:[ \t]+.*(?:\r?\n|$))*)/m.exec(frontmatter[1]);
  if (!metadata) return 0;
  const line = /^[ \t]+version:[ \t]*(.*)$/m.exec(metadata[1]);
  if (!line) return 0;
  const version = /^(["']?)(\d+)\1[ \t]*$/.exec(line[1].trimEnd());
  return version ? Number(version[2]) : null;
}

function versionAt(commit) {
  try {
    return skillVersion(git("show", `${commit}:${SKILL_FILE}`));
  } catch {
    return null; // the skill wasn't there yet
  }
}

const changed = git("diff", "--name-only", base, "HEAD", "--", SKILL_DIR).trim();
if (!changed) {
  console.log(`${SKILL_DIR} didn't change: nothing to check.`);
  process.exit(0);
}
const before = versionAt(base);
const after = versionAt("HEAD");
if (after === null) {
  console.error(`${SKILL_FILE} has no readable metadata.version (a whole number).`);
  process.exit(1);
}
if (before !== null && after <= before) {
  console.error(
    [
      `${SKILL_DIR} changed, but metadata.version in ${SKILL_FILE} is still ${after}.`,
      "Raise it (and in annotate-ui's public/skills copy), so the Annotate app",
      "tells users with an older copy to update:",
      ...changed.split("\n").map((file) => `  changed: ${file}`),
    ].join("\n"),
  );
  process.exit(1);
}
console.log(`${SKILL_DIR} changed and its version went from ${before ?? "none"} to ${after}.`);
