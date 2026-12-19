# Maintaining xannotate-skills

## Plugin files

Files: `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (Claude Code), `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json` (Codex), `.cursor-plugin/plugin.json` (Cursor), `.mcp.json` (Claude Code and Codex, needs `"type": "http"` for Claude Code), `mcp.json` (Cursor, `url` only), and the icon, once for Claude's directory and once for Codex and Cursor (do not write its file name in this document: Claude's directory refuses a version whose docs name an image next to commands). Codex and Cursor need the skill folder itself in `skills` (`./xannotate-session-start`); `./` finds no skill in either. Cursor also lists a plugin installed in Claude Code, so one installed in both shows twice there. The skill starts on its own only for an Annotate prompt: its description limits it to a message with a `Run skill /xannotate-session-start`, `Handoff mode: coordinator` or `Live role:` line, or the typed command. It is not manual-only, because Claude Code does not run a `/command` inside pasted text, so a pasted hand off prompt could not start a manual-only skill there. Keep the two MCP files and the three manifests' `version` in step. Check with `claude plugin validate . --strict`.

Claude's directory shows `README.md` as the listing text, so keep maintainer notes here.

`xannotate-help` is a separate skill on purpose: it answers questions about Annotate and points to the download, while `xannotate-session-start` must never start for a question.

## The old skill folder

The old `annotate-session-start` folder stays here for now, unchanged, only because Annotate versions from before the rename (Windows, and Macs that haven't updated) still install it by that name. The plugin doesn't include it. Don't install it with a current Annotate, and don't edit it. Remove it once the Windows app with the new name is live in the Microsoft Store.

## Versioning

`xannotate-session-start/SKILL.md` carries `metadata.version` (a whole number). The Annotate app requires a minimum (`XANNOTATE_SESSION_START_SKILL_VERSION`) and warns beside the agent picker when an installed copy is older, or has no version. When an app release needs new skill behavior:

1. Bump `metadata.version` here and in annotate-ui's `public/skills/xannotate-session-start/SKILL.md`.
2. Merge to `main` (skills.sh installs from `main`).
3. Then raise `XANNOTATE_SESSION_START_SKILL_VERSION` in the app to match.

## Publish

1. Push to `main` of `https://github.com/xannotate/xannotate-skills.git`. Raise `version` in all three manifests with every release.
2. skills.sh installs from `main` and lists the skill from install telemetry.
3. Claude's directory follows `main` and checks each new commit.
4. Cursor reviews each update before it goes out.
5. OpenAI takes a ZIP. Build it with `scripts/build-openai-plugin-zip.mjs` in the annotate repo, then upload it.
