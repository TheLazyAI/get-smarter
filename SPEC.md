# Agent Relay build specification

## Product promise

Bring Codex into an existing, months-old agent-assisted project with the
smallest trustworthy context needed to work safely.

## First runnable loop

1. `relay init <repo>` inspects an existing repository and proposes a Relay
   layer without overwriting existing instructions or current work.
2. `relay onboard codex` builds the smallest source-grounded Codex orientation
   set: product identity, current truth, durable decisions, active task,
   watchlists, unknowns, and safety boundaries.
3. The resident agent performs an exception-only collision check using context
   it uniquely holds. Stable conditions are not reverified.
4. Codex states its understanding and planned scope, then works only within the
   accepted project boundary. Code-changing demonstrations use an isolated
   branch or worktree from a named checkpoint.
5. `relay check` validates structure, sources, links, lifecycle state, and
   obvious privacy hazards.
6. `relay tidy` promotes lasting results, resolves or supersedes messages,
   archives low-value temporary material, detects drift, and rebuilds the
   smallest trustworthy orientation set.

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

## Success evidence

- A fresh Codex task becomes productive from the generated orientation set.
- Codex does not touch an explicitly protected active checkout.
- The resident check catches at least one piece of asymmetric context without
  duplicating Codex's work.
- Cleanup detects or resolves stale, conflicting, or superseded knowledge.
- A judge can install and run the fixture without private accounts or data.
