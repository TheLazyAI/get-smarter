# Rules for coding agents working in Get Smarter

## What this is

Get Smarter is a Codex-first hackathon entry for safely introducing Codex into
an established project with accumulated agent-assisted context. Its internal
Relay protocol uses OKF-compatible Markdown for durable knowledge while adding
onboarding, coordination, watchlists, cleanup, and safety behavior.

## Orientation

At the start of a task, read:

1. `AGENTS.md`
2. `PROJECT_STATUS.md`
3. `CURRENT_TASK.md`
4. Relevant entries in `DECISIONS.md`
5. Only the protocol or origin documents required by the task

## Operating rules

1. Unknowns stay unknown. Source-backed claims identify their source and
   confidence; do not promote inference into established project truth.
2. Treat agents as capable peers. The default cross-agent request is a quick
   asymmetric-context or collision check, not duplicated implementation or an
   exhaustive audit.
3. Accepted conditions become watchlists. Report changes and exceptions rather
   than repeatedly verifying stable facts.
4. Preserve clear human intent as standing direction. Ask again only when a
   material change creates a genuinely new decision or authority boundary.
5. Cleanup is part of the lifecycle. Promote durable results, resolve or
   supersede consequential messages, remove low-value chatter, and validate
   sources, current status, drift, and privacy.
6. Never overwrite or restructure a user's existing project during onboarding.
   Generate a preview and preserve existing agent instructions.
7. Never store secrets, credentials, authentication state, private chat
   transcripts, or sensitive project content in examples or fixtures.

## Product boundary

- Get Smarter is the entry and human-facing promise. Relay is the internal
  protocol and implementation vocabulary.
- OKF is the open knowledge format beneath Relay; do not claim Relay behavior is
  part of the OKF specification.
- Build Week proves a Codex-first introduction into a Claude-built project.
  Broader agent compatibility is an architectural possibility until tested.
- Parallel Claude and Codex conversations were used to design Relay; they are
  not a required product workflow.
- The MVP uses the agents' existing conversation surfaces. Do not build a new
  chat application unless later evidence shows it is necessary.
- Design for an owner who may not have formal development training and may have
  experienced regressions from poorly grounded agent work. The product must
  increase informed control, not require the owner to become an agent courier
  or change-management expert.

## Environment

Use Node 24+ and TypeScript for normal development. Keep dependencies minimal.
Do not activate, modify, reuse, or create Python virtual environments unless the
task explicitly requires one and the developer approves the exact environment.

## Deadline

OpenAI Build Week submission deadline: 2026-07-21 17:00 PT. Prefer one complete,
runnable onboarding loop over a broad collection of partial capabilities.
