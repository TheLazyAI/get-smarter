# Agent Relay project status

Updated: 2026-07-16

## Working now

- A manually exercised, repository-backed coordination process exists in the
  BouGPT project.
- Claude and Codex independently mapped the safe-introduction workflow and
  substantially agreed on resident/guest context, collision checks, watchlists,
  isolation, revision-bound approval, human authority, and cleanup.
- Real evidence includes an unsafe color strategy being rejected, dirty-file
  overlap being caught, an accepted checkpoint being established, and a fresh
  Codex worker operating in an isolated worktree.

## Not built yet

- Standalone Relay CLI.
- Codex onboarding plugin or skill.
- Deterministic Relay schema validator and cleanup engine.
- Public months-old-project fixture.
- Judge-ready installation and demonstration path.

## Important boundaries

- Agent Relay is independent from BouGPT. BouGPT/Medusa remains the origin case
  study and should not be imported as a runtime dependency.
- OKF is the underlying open format; Relay owns the protocol and tooling layered
  on it.
- Codex is the tested incoming agent for Build Week. Other-agent compatibility
  remains unverified until demonstrated.
- The original coordination records remain in BouGPT. Snapshots under
  `docs/origin/` preserve provenance for this repository.
