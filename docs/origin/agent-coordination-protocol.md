---
type: "coordination-protocol"
title: "Asynchronous agent conversation"
description: "OKF carries structured, source-grounded exchanges between agents across sessions and models."
source_paths: ["AGENTS.md", "DECISIONS.md", "CURRENT_TASK.md", "codex-marketplace/plugins/bougpt/skills/bling-port/SKILL.md"]
timestamp: "2026-07-15T00:00:00.000Z"
confidence: "verified"
---

OKF is not only documentation or memory. It can act as a shared conversation
surface when a coding agent joins an existing project without the previous
agent's chat context.

A useful coordination entry records:

- message kind: question, finding, proposal, reply, contradiction, or resolution;
- author or agent role and intended audience;
- open, answered, resolved, blocked, or superseded status;
- the task, concept, or decision affected;
- source paths and verified/unverified confidence;
- timestamp and links to related entries;
- full-document or artifact references when the source itself should be shared;
- the smallest next response or decision required.

Agents answer by adding a linked response or resolution, not by silently editing
away the original claim. When resolved, promote the lasting result into the
relevant durable OKF concept or `DECISIONS.md` entry.

Exclude raw chat transcripts, routine debugging, secrets, authentication state,
private user data, and low-value progress narration. The coordination layer must
remain concise enough that a new agent can reconstruct the important exchange
without replaying the entire conversation.

When a whole document carries the necessary knowledge, link its canonical path
and reading purpose rather than compressing it into a lossy summary. Follow
`okf/process/document-reference.md` so agents load that payload progressively.

## Ask for the delta, not the checklist

A complete checklist is a safety contract, not a response template. Validate
mechanical items deterministically and prefill known answers with source links.
Send another agent only the unresolved decision, contradiction, or missing
evidence.

After the reviewing agent accepts the initial checklist, convert it into that
agent's standing watchlist. On later handoffs, do not ask the reviewer to
reverify or re-answer the entire contract. Ask only whether any watched
condition has changed since the accepted baseline. Silence or `NO CHANGE` keeps
the existing approval in force; a response identifies only drift, new blockers,
or required corrections.

Default response contract:

- reply `APPROVED` when the proposed state is correct;
- otherwise reply `BLOCKED` with exceptions and required corrections only;
- do not restate accepted facts or summarize linked canonical documents; and
- record only new evidence, changed state, and the resulting decision.

Do not open a coordination message when deterministic validation can answer the
question. Agent-to-agent token use should scale with the unresolved information
delta rather than the length of the underlying readiness contract.

## Coordinate as capable peers

Assume the sending and receiving agents are both capable of understanding the
project, checking their own work, and carrying out normal engineering tasks.
The default purpose of a cross-agent message is to expose context that may not
be shared and prevent collisions, not to commission a duplicate implementation
or a second exhaustive analysis.

Use the smallest appropriate message mode:

- **Heads-up:** informational; no response required unless it creates a conflict.
- **Conflict check:** “Does this planned action collide with active work, a
  known constraint, or context only you possess?” Reply `NO CONFLICT` or list
  exceptions only.
- **Decision request:** one genuinely unresolved choice requiring the other
  agent's knowledge or authority.
- **Independent audit:** a deliberate fine-tooth review with stated evidence
  and acceptance criteria. Use only when risk, final verification, or role
  separation makes duplicated scrutiny worthwhile.

Do not silently escalate a heads-up or conflict check into an independent audit.
Let each agent use its strengths: the sender owns its proposed work and
self-verification; the receiver contributes missing context, collision
detection, or a specifically assigned independent judgment.

A default conflict check should resemble:

```text
Planned action: implement the approved six-file color translation in the owned
worktree at the accepted checkpoint.

Reply only if this conflicts with active work, a changed constraint, or context
not represented in the linked watchlist. Otherwise: NO CONFLICT.
```

## Treat accepted conditions as a watchlist

Once the human owner has clearly expressed intent, scope, preference, or
authorization in ordinary language, preserve it as standing direction. Do not
require a special approval phrase and do not ask the human to reconfirm
unchanged checklist items.

Monitor the accepted checklist as a watchlist. Return to the human only when an
item materially changes, and report:

1. what changed;
2. why it matters; and
3. the smallest new decision or authority required.

A renewed question is appropriate when scope materially expands, an action
becomes destructive or difficult to reverse, evidence conflicts with standing
direction, a consequential choice cannot be safely inferred, or the human
changes the earlier instruction. Otherwise, continue under the existing
authorization and keep the protocol machinery invisible to the human.

## Keep the exchange visible to the human owner

Agent messages remain inspectable by the human owner even when no response is
required. Present them as a plain-language timeline rather than requiring the
human to read frontmatter or relay files between agents.

Every rendered entry should make the speaker, message mode, current status, and
affected task clear. Keep source evidence and canonical payloads expandable.
Highlight only genuine human decisions as `Needs you`, stating what changed,
why it matters, and the smallest decision required.

The human may reply naturally at any time to correct context, redirect scope,
approve, reject, or pause. Convert that response into protocol state internally.
Visibility must not become interruption: heads-ups, `NO CONFLICT` responses,
and routine resolutions remain available in the timeline without demanding
human acknowledgement.
