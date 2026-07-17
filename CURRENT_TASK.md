# Current task

Updated: 2026-07-16

## Objective

Turn the discovered Claude-to-Codex workflow into a bounded, judge-runnable
Agent Relay MVP without disturbing BouGPT's active Medusa work.

## Immediate work

1. Compare the Claude process map and Codex synthesis in `docs/origin/`.
2. Promote their shared model into a concise versioned protocol.
3. Resolve only the real deltas: explicit acknowledgement versus silence,
   case-study human gates versus universal rules, and the exact cleanup cycle.
4. Define the smallest public fixture and CLI vertical slice.
5. Keep Codex introduction—not generic multi-agent orchestration—as the Build
   Week demonstration spine.

## Done when

- The merged protocol is internally consistent and credits OKF accurately.
- The MVP commands and fixture scenario are specific enough to implement.
- No Relay work modifies BouGPT or Medusa outside deliberately copied,
  sanitized case-study evidence.

## Stop conditions

- Do not invent support for agents that have not been tested.
- Do not copy secrets, authentication state, private data, or raw chats from the
  origin project.
- Do not turn watchlist checks into repeated exhaustive audits.
- Do not begin a broad UI or orchestration platform before the CLI onboarding
  and cleanup loop works end to end.
