# Agent Relay product brief

Agent Relay is a developer tool for safely introducing Codex into an existing
project with months of accumulated agent-assisted development.

It addresses a familiar fear: a new capable agent can improve the project, but
may lack decisions, active-work knowledge, conventions, and safety boundaries
that live in another agent's history. The human should not need to replay that
history or translate messages between agents.

Relay creates a small, source-grounded repository layer that Codex can read. A
resident agent contributes only asymmetric context—changed constraints,
collisions, or relevant knowledge absent from the repository. Accepted
conditions become watchlists. Clear human direction persists. Code-changing
work remains isolated and reversible. Cleanup keeps the shared context smaller
and more trustworthy over time.

The files are OKF-compatible. The workflow is Relay.

For Build Week, Codex is the essential incoming agent and BouGPT/Medusa is the
real origin case study. Broader agent compatibility is possible in theory but
is not the primary or currently verified claim.
