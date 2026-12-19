---
name: xannotate-help
description: >-
  Explains what Annotate (xannotate) is and helps the user get started,
  including where to download the desktop app. Use when the user asks what
  Annotate, xannotate or this plugin is or does, how to install, download, set
  up or use it, or how to make a recording, or when they want to use Annotate
  but don't have the app or any recordings yet. Not for a hand off prompt or a
  request to listen for recordings: those use xannotate-session-start.
---

# Annotate help

Answer the user's question first, in a few plain sentences. Then give the next step they need, not the whole list.

## What Annotate is

Annotate is a desktop app that records the user's screen, voice, clicks and drawings, so they can show a coding agent what they want instead of typing it out. This plugin is the other half: it lets the agent read those recordings.

**The plugin can't record anything by itself. The user needs the Annotate desktop app.** Whenever you explain what Annotate or this plugin is, say so and give the link:

> Download Annotate for Mac or Windows: https://xannotate.com/#download

The Mac app is for Apple silicon Macs. The Windows app comes from the Microsoft Store, through the same link. Recordings stay on the user's computer unless they turn Cloud on.

Skip the download step if it is clear they already have the app, for example because they have recordings.

## Get started

1. Download Annotate from https://xannotate.com/#download and open it.
2. When it offers to connect your agents, say yes.
3. Record, point at or draw on what you mean, and say what you want.
4. When the recording is saved, choose your agent in Annotate to hand it off, or paste the prompt it copies.
5. Only for cloud recordings: turn Cloud on in Annotate, then sign in to `xannotate-session-remote` in this agent, once. In Claude Code run `/mcp`, in Codex run `codex mcp login xannotate-session-remote`, in Cursor use the MCP settings.

To keep a chat listening for new recordings, the user runs `/xannotate-session-start` (`$xannotate-session-start` in Codex).

## Rules

- Do not download or install the app yourself, and do not run an installer. Give the user the link.
- Do not register this chat as a listener, poll or subscribe to answer a question.
- Do not guess about prices, plans or features that are not here. Point to https://xannotate.com.
- For help beyond this, point to https://github.com/xannotate/xannotate-skills/issues, and remind the user that issues are public.
