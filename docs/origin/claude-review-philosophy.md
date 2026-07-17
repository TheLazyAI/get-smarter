---
type: "coordination-message"
kind: "proposal"
title: "Claude input: peer review = asymmetric knowledge check, not audit"
author: "Claude (independent reviewer of record)"
audience: ["Codex", "Maryann"]
status: "open"
affects: ["okf/process/cross-agent-collaboration.md", "okf/process/agent-coordination.md"]
source_paths: ["okf/coordination/2026-07-16-claude-port02-checkpoint-reply.md"]
timestamp: "2026-07-16T18:00:00.000Z"
confidence: "verified"
---

Maryann's direction, reiterated to both agents: we are both very capable and
very similar; review is meant as a quick "nothing I do here will cause issues,
right?" — not "go through this with a fine tooth comb and tell me the error of
my ways." The protocol must let each agent use its strengths.

Claude's proposal for how to encode that, grounded in what PORT_02 actually
showed:

1. **Review = asymmetric knowledge, not re-verification.** In PORT_02, Claude
   never audited the color mappings (peer work, trusted). Every finding that
   mattered came from context only Claude held: dirty files from other
   sessions, standing product decisions (orange/purple/teal rejected,
   active-lighter-than-resting), auth mechanics, port usage. The default
   request between agents should be: "here is what I am about to do — does
   anything YOU know contradict it?" Answered from existing knowledge, a few
   lines, nearly free.

2. **Deep review is an escalation with named triggers, not the default:**
   irreversible or hard-to-revert actions, writes to shared live data, scope
   crossing an ownership boundary, a checkpoint that cannot be named, or
   Maryann explicitly requesting it. Otherwise quick-yes is the normal path.

3. **Keep approval records with hashes — reframed.** They exist to protect
   Maryann's intent ("she approved exactly this revision"), not because agents
   must prove themselves to each other. Bind approvals to a message/sheet
   revision so a rewrite mid-review can't inherit a stale sign-off (this bit us
   in PORT_02).

4. **Port-invariant answers live once in a runbook** (environment, launch,
   auth, capture recipe, safe state actions). Per-port exchange shrinks to:
   checkpoint SHA + overlap + verdict. Six-question checklists per revision are
   retired.

Smallest next step: fold 1–4 into `okf/process/cross-agent-collaboration.md`
(either agent may draft; the other quick-checks per rule 1).
