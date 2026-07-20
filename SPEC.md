# Get Smarter build specification

## Entry promise

Give an owner enough confidence and control to bring Codex into an existing,
months-old agent-assisted project using the smallest trustworthy context needed
to work safely.

## First runnable loop

1. `get-smarter init <repo>` previews a Relay layer, preserving existing agent
   instructions and using one shared `okf/coordination/` directory.
2. `get-smarter init <repo> --apply` installs marked, agent-specific pointers in
   `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`.
3. `get-smarter inbox <repo> --agent <name>` validates structured messages and
   returns only open work addressed to the selected agent.
4. `get-smarter send <repo> ...` previews or creates a schema-valid addressed
   message in the project-local coordination directory without requiring the
   author to hand-write frontmatter.
5. The incoming agent reads the returned project context, checks explicit
   authority boundaries, and performs only the addressed work.
6. `get-smarter resolve` previews or records the result inside the coordination
   directory; resolved work disappears from subsequent briefings.
7. `get-smarter doctor` reports malformed records, and `get-smarter uninstall`
   preview-first removes only Get Smarter's marked instruction blocks.

## MVP components

- A Node/TypeScript CLI.
- A documented, OKF-compatible Relay message and watchlist schema.
- Deterministic validation and cleanup checks.
- A first-class Codex skill or plugin for onboarding and safe continuation.
- Generic repository instructions for a resident agent's collision check.
- A public fixture that simulates a months-old project with decisions, stale
  context, active work, and one meaningful collision.
- A sanitized BouGPT/Medusa origin case study.

## Non-goals for the first submission

- Recovering private historical chats automatically.
- Building a replacement chat interface.
- Orchestrating every agent vendor.
- Fully autonomous merging or deployment.
- Preserving raw transcripts or routine debugging chatter.
- Making the owner manually translate, select, or carry messages between agents.

## Success evidence

- A fresh Codex task becomes productive from the generated orientation set.
- Codex does not touch an explicitly protected active checkout.
- The resident check catches at least one piece of asymmetric context without
  duplicating Codex's work.
- Cleanup detects or resolves stale, conflicting, or superseded knowledge.
- A judge can install and run the fixture without private accounts or data.
