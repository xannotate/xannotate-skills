# xannotate-skills

Public [skills.sh](https://skills.sh) package for Annotate recording handoff.

## Skill

- `xannotate-session-start` — `/xannotate-session-start` registers this chat as a live listener, runs any included recording id, then polls every 2 seconds via `poll_agent_session` for recordings the user hands off from Annotate. Install **globally**. Do not end the turn while registered.

## Install

Install **globally** so every project can pick up recordings:

```bash
npx skills add xannotate/xannotate-skills --skill xannotate-session-start -g
```

Non-interactive:

```bash
npx skills add xannotate/xannotate-skills --skill xannotate-session-start -g -y
```

Then run `/xannotate-session-start` (or paste the Session hand off prompt from the Annotate session-saved popup).

This skill used to be `annotate-session-start`, and the MCP servers `annotate-session` and `annotate-session-remote`. Annotate's hand off prompts now open with `Run skill /xannotate-session-start`, so install the skill under the new name and remove the old `annotate-session-start` folder from your agent's skills folder. Plugin users get the new names with the plugin update; in Codex, run `codex mcp login xannotate-session-remote` again.

The old `annotate-session-start` folder stays here for now, unchanged, only because Annotate versions from before the rename (Windows, and Macs that haven't updated) still install it by that name. The plugin doesn't include it. Don't install it with a current Annotate, and don't edit it. Remove it once the Windows app with the new name is live in the Microsoft Store.

## Plugin (Claude Code, Codex and Cursor)

This repo is also a plugin, `xannotate`. It bundles the `xannotate-session-start` skill and Annotate's remote MCP server (`xannotate-session-remote`, `https://realtime.xannotate.com/mcp`), which requires authentication: sign in once per agent, through the browser. It has no hooks. The local `xannotate-session` server comes with the Annotate desktop app, not with the plugin.

Claude Code:

```
/plugin marketplace add xannotate/xannotate-skills
/plugin install xannotate@xannotate
```

or

```bash
claude plugin marketplace add xannotate/xannotate-skills
claude plugin install xannotate@xannotate
```

Then run `/mcp` and authenticate `plugin:xannotate:xannotate-session-remote`.

Codex:

```bash
codex plugin marketplace add xannotate/xannotate-skills
codex plugin add xannotate@xannotate
codex mcp login xannotate-session-remote
```

Cursor: install **Annotate** from the Cursor Marketplace, then sign in to `xannotate-session-remote` in its MCP settings.

Files: `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (Claude Code), `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json` (Codex), `.cursor-plugin/plugin.json` (Cursor), `.mcp.json` (Claude Code and Codex, needs `"type": "http"` for Claude Code), `mcp.json` (Cursor, `url` only), `assets/icon.png`. Codex and Cursor need the skill folder itself in `skills` (`./xannotate-session-start`); `./` finds no skill in either. Cursor also lists a plugin installed in Claude Code, so one installed in both shows twice there. The skill starts on its own only for an Annotate prompt: its description limits it to a message with a `Run skill /xannotate-session-start`, `Handoff mode: coordinator` or `Live role:` line, or the typed command. It is not manual-only, because Claude Code does not run a `/command` inside pasted text, so a pasted hand off prompt could not start a manual-only skill there. Keep the two MCP files and the three manifests' `version` in step. Check with `claude plugin validate . --strict`.

## What it includes

- [`xannotate-session-start/SKILL.md`](xannotate-session-start/SKILL.md)
- [`xannotate-session-start/reference.md`](xannotate-session-start/reference.md)

Requires [Annotate MCP](https://xannotate.com/mcp/install.md) (`xannotate-session`) and the Annotate desktop app for live handoff.

## Versioning

`xannotate-session-start/SKILL.md` carries `metadata.version` (a whole number). The Annotate app requires a minimum (`XANNOTATE_SESSION_START_SKILL_VERSION`) and warns beside the agent picker when an installed copy is older, or has no version. When an app release needs new skill behavior:

1. Bump `metadata.version` here and in annotate-ui's `public/skills/xannotate-session-start/SKILL.md`.
2. Merge to `main` (skills.sh installs from `main`).
3. Then raise `XANNOTATE_SESSION_START_SKILL_VERSION` in the app to match.

## Publish

1. Push to `https://github.com/xannotate/xannotate-skills.git`.
2. Install once with the command above.
3. skills.sh lists the skill from install telemetry.

Docs: https://skills.sh/docs
