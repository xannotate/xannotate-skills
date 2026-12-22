# Annotate for coding agents

[Annotate](https://xannotate.com) records your screen, your voice and what you point at or draw. This plugin, `xannotate`, lets your coding agent read those recordings, so you can show a bug or a change instead of typing it out.

It works in Claude Code, Codex and Cursor.

**You need the Annotate desktop app to make recordings. [Download it for Mac or Windows](https://xannotate.com/#download).**

## What you can do

- **Hand off a recording.** Record in Annotate, choose your agent, and the agent reads the recording and does what you asked for.
- **Keep a chat listening.** Run `/xannotate-session-start` (`$xannotate-session-start` in Codex) and the chat picks up each new recording you hand off, until you stop it.
- **Ask about a recording.** For example: "Summarize what I asked for in my latest Annotate recording" or "Show the frames where the menu flickers".

## What you need

- The Annotate desktop app, to make recordings: [download it](https://xannotate.com/#download) for Mac (Apple silicon) or Windows
- An Annotate account, for cloud recordings. Cloud is off until you turn it on for a recording.

## Install

Claude Code:

```bash
claude plugin marketplace add xannotate/xannotate-skills
claude plugin install xannotate@xannotate
```

Then run `/mcp` and sign in to `plugin:xannotate:xannotate-session-remote`.

Codex:

```bash
codex plugin marketplace add xannotate/xannotate-skills
codex plugin add xannotate@xannotate
codex mcp login xannotate-session-remote
```

Cursor: in the Annotate app, choose **Install cloud plugin**, then sign in to `xannotate-session-remote` in Cursor's MCP settings.

To install only the skill, without the plugin:

```bash
npx skills add xannotate/xannotate-skills --skill xannotate-session-start -g
```

## What's inside

- **The `xannotate-session-start` skill.** It tells the agent how to read a recording and how to listen for the next one. It starts only when you run it, or when you paste a prompt that Annotate made for a hand off, Parallel tasks or Annotate Live.
- **The `xannotate-help` skill.** It explains what Annotate is and where to download it, when you ask.
- **Annotate's remote MCP server**, `xannotate-session-remote`, at `https://realtime.xannotate.com/mcp`. You sign in once per agent, in the browser.

There are no hooks, and the plugin installs no other packages. Recordings that stay on your computer are read through a separate local server, `xannotate-session`, which comes with the desktop app.

## What it reads, sends and runs

- **Reads:** the cloud recordings in your own Annotate account: frames, transcript, timeline, and files you attached. Your agent receives what it reads, so its provider's privacy terms apply too.
- **Sends to Annotate:** a short chat title, whether the chat is idle or working, and the progress of each recording. Annotate shows these in its list of listening chats.
- **Runs on your computer:** nothing of its own. Listening uses only Annotate's MCP tools, with no shell commands, no files and no tokens passed to the agent.
- **Does not** delete or change your recordings.

Cloud recordings are deleted automatically after the time your plan allows. See the [privacy policy](https://xannotate.com/privacy) and [terms](https://xannotate.com/terms).

## Stop listening

Press Stop in the chat, or tell the agent to stop. It starts again only when you run `/xannotate-session-start`.

## Help

Open an issue at [github.com/xannotate/xannotate-skills/issues](https://github.com/xannotate/xannotate-skills/issues). Leave out private recordings and sign-in details, since issues are public.

Upgrading from `annotate-session-start`? Remove that folder from your agent's skills folder. In Codex, run `codex mcp login xannotate-session-remote` again.
