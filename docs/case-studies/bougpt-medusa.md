# BouGPT and Medusa origin case study

Agent Relay was discovered while Codex joined BouGPT work targeting Medusa, an
application Maryann had already spent months building with Claude.

The introduction surfaced a real coordination problem: Codex could inspect and
implement capably, while Claude possessed asymmetric context about active work,
standing visual decisions, authentication, environment setup, and accepted
checkpoints. Maryann wanted both agents' strengths without becoming their
messenger or risking Medusa's live checkout.

The manual protocol produced concrete outcomes:

- active-checkout protection through a separate named worktree;
- rejection of an unsafe global color remap;
- detection and resolution of overlapping dirty files;
- approval bound to an exact artifact and checkpoint revision;
- exception-only resident-agent context checks;
- a bounded fresh-context implementation;
- independent evidence review; and
- promotion of lasting decisions into repository knowledge.

The first implementation also exposed costs that Relay must fix: large
checklists caused repeated answers and unnecessary tokens, stable approvals were
reconfirmed too often, and shared knowledge needed an explicit cleanup cycle.

The sanitized source snapshots in `docs/origin/` retain the independent Claude
and Codex maps that produced the merged product direction.
