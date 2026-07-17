---
type: "knowledge-maintenance-protocol"
title: "OKF maintenance and tidying"
description: "Regular curation keeps agent conversations, references, and durable concepts current and trustworthy."
source_paths: ["AGENTS.md", "DECISIONS.md", "PROJECT_STATUS.md", "CURRENT_TASK.md", "okf/process/agent-coordination.md", "okf/process/document-reference.md"]
timestamp: "2026-07-15T00:00:00.000Z"
confidence: "verified"
---

OKF requires active maintenance because stale shared knowledge can misdirect
every later agent.

## Handoff pass

At each meaningful agent handoff:

1. Replace `CURRENT_TASK.md` if the objective changed.
2. Update material capability, blocker, and verification changes in
   `PROJECT_STATUS.md`.
3. Mark answered coordination questions resolved and link their resolution.
4. Promote lasting results into a durable concept or `DECISIONS.md`.
5. Flag broken sources, conflicting claims, and suspected document drift found
   during the task.
6. Remove routine chatter and duplicated summaries that carry no lasting value.

## Deep pass

Before a port, release, or major workflow change, also check:

- every referenced local path still exists and remains within its recorded
  scope;
- mutable documents still match their recorded revision or digest;
- verified confidence remains supported by the cited sources;
- open, blocked, and superseded entries have truthful status and links;
- duplicate concepts have one canonical owner;
- decisions and current instructions do not contradict each other;
- no secret, authentication state, private data, or unauthorized content entered
  the knowledge layer;
- archived material is excluded from ordinary agent orientation unless a task
  explicitly needs its history.

Do not silently rewrite consequential history. Mark an entry `superseded`, link
its replacement and reason, and preserve the source trail. Delete only material
whose removal cannot hide a decision, contradiction, approval, or provenance.

These checks are currently a documented operating process. Future BouGPT tooling
should automate deterministic parts such as broken paths, required metadata,
duplicate identifiers, unresolved-age reports, and digest drift while leaving
semantic promotion and deletion under human review.
