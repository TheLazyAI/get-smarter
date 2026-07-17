# Agent Relay

Agent Relay helps a developer bring Codex into an existing project that has
already accumulated months of code, decisions, conventions, active work, and
agent context.

The immediate Build Week question is:

> How do I bring Codex safely into a project I have been building for months
> with another coding agent—without replaying months of chats, missing important
> decisions, or undoing active work?

Relay uses OKF-compatible Markdown as its portable knowledge foundation. Relay
adds the operating protocol: Codex orientation, resident-agent collision checks,
standing watchlists, persistent human intent, revision-bound approvals, cleanup,
and safe handoffs into isolated work.

This repository is the independent product. BouGPT and Medusa are its origin
case study and first real evidence, not dependencies of the eventual tool.

## Status

The protocol has been exercised manually in a real Claude-to-Codex introduction.
The standalone CLI and Codex integration are not built yet. See
`PROJECT_STATUS.md` and `CURRENT_TASK.md` before beginning work.

## Intended first experience

```text
relay init /path/to/existing-project
relay onboard codex
relay check
relay status
relay tidy
```

The product should install into an existing repository without overwriting its
instructions or requiring the project to migrate into a template.
