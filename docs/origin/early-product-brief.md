# Agent Relay — product brief

Status: concept preserved for independent exploration
Working name only: **Agent Relay**
Origin: discovered while coordinating Codex, Claude, fresh-context workers,
independent reviewers, and a human owner during BouGPT's Medusa ports.

## Product thesis

AI coding agents are increasingly capable, but their useful context is commonly
trapped inside one chat, one model, or one tool. When another agent joins, the
human must replay the history, translate decisions, identify current truth, and
hope that constraints survive the handoff.

Agent Relay helps a developer bring Codex into an existing project that has
already accumulated months of implementation, decisions, conventions, active
work, and agent conversation. It makes the repository a shared, inspectable
coordination surface and carries the smallest consequential exchange needed to
continue work safely: questions, findings, proposals, contradictions, replies,
resolutions, evidence, confidence, and the exact next decision.

It is not a transcript archive and not unrestricted autonomous agent chatter.
It is a governed protocol for project continuity, handoffs, and review.

## The experience worth preserving

The process felt unusually satisfying because:

- Maryann remained the owner without becoming a manual courier between agents;
- Codex and Claude could disagree constructively without sharing a session;
- each agent had to make its evidence and requested decision explicit;
- a fresh worker could act from a bounded package instead of absorbing the full
  project history;
- unsafe scope, dirty-checkout overlap, weak contrast, and evidence races were
  caught before approval;
- consequential knowledge survived, while routine chatter did not become
  permanent context; and
- every change remained reviewable, attributable, and reversible.

That feeling is a product requirement. A successful Relay should make a person
feel informed and in control, not surrounded by agents that require supervision.

## Existing proof inside BouGPT

This concept already has real operating evidence:

- `AGENTS.md` holds permanent constraints.
- `PROJECT_STATUS.md` holds current project truth.
- `DECISIONS.md` preserves durable decisions and reasoning.
- `CURRENT_TASK.md` provides one replaceable next-action surface.
- `okf/` contains source-grounded reusable knowledge.
- `okf/coordination/` contains addressed, linked inter-agent exchanges.
- PORT sheets carry checkpoints, file allowlists, evidence requirements, and
  definitions of done.
- isolated worktrees and independent review keep execution separate from
  authorship and approval.

The PORT_02 color-system exchange is the first strong case study. Codex requested
a checkpoint and environment decision; Claude rejected the earlier unsafe
global-remap direction, approved a safer six-file semantic translation, supplied
the accepted baseline and capture recipe, and returned a linked response. A
fresh-context worker then implemented the bounded task and a separate reviewer
found defects before human approval.

## Product boundary

Relay should be repository-local, model-agnostic, progressive, and inspectable.
It should work when agents do not share chat context and should not require them
to share hidden memory.

Every consequential message should identify:

- kind: question, finding, proposal, reply, contradiction, or resolution;
- author or role and intended audience;
- open, answered, resolved, blocked, or superseded status;
- affected task, decision, or knowledge concept;
- source evidence and verified or unverified confidence;
- timestamp and related-message links; and
- the smallest response or decision required next.

Resolved knowledge is promoted into current status, a durable decision, or an
OKF concept. Superseded claims remain linked rather than being silently erased.
Secrets, authentication state, raw transcripts, private data, routine progress,
and debugging noise do not belong in the relay.

OKF is the open storage and interchange format beneath Relay. Relay supplies the
agent-introduction workflow, message semantics, watchlists, lifecycle,
governance, safety behavior, cleanup protocol, and human experience. The files
can remain OKF-compatible without presenting Relay as part of the OKF
specification.

## Minimum useful product

The first runnable version needs more than a folder convention:

1. A documented message schema with deterministic validation.
2. An inbox that shows what each agent or human role needs to answer.
3. Commands to create, reply to, resolve, supersede, and promote messages.
4. A first-class cleanup protocol for stale threads, broken sources,
   conflicting current truth, duplicate concepts, document drift, and privacy
   risk.
5. A clear visual timeline connecting evidence, decisions, implementations,
   reviews, and human approval.
6. Safety contracts for checkpoints, file scope, independent review, and
   reversible execution when a message authorizes code changes.

## Token-efficient conversation

The first real workflow exposed an important failure mode: a comprehensive
readiness checklist was used as the message sent to the reviewing agent. That
made the reviewer answer every item and restate facts that were already present
in the repository. The result was safe but unnecessarily expensive and slow.

Relay must separate the **safety contract** from the **response requested**:

- Keep the complete checklist as a durable contract and validate everything
  deterministic with code.
- Once the reviewing agent accepts that contract, turn it into the reviewer's
  standing watchlist; later reviews report only changed conditions.
- Have the sender prefill already-known answers with source references instead
  of asking the receiver to rediscover or restate them.
- Send only unresolved decisions, contradictions, or missing evidence to the
  other agent.
- Ask for an exception-only response: `APPROVED` when the proposed state is
  correct, or a short list of blockers and corrections when it is not.
- Link canonical payloads rather than embedding or summarizing them again.
- Explicitly request that the receiver not recap accepted context.
- Record only the changed facts and resulting decision in the reply.
- Avoid an agent message entirely when deterministic validation can settle the
  question.

A compact handoff should resemble:

```text
Decision needed: approve checkpoint and six-file scope.
Proposed state: checkpoint b12d029; allowlist linked below.
Already verified: worktree isolation, clean typecheck, no active overlap.
Open issue: confirm whether globals.css has planned concurrent edits.
Reply: APPROVED, or BLOCKED with exceptions only. Do not restate accepted facts.
```

The full checklist still supports auditing, but it is no longer an invitation
for another model to generate a full parallel report. Token use should scale
with the unresolved delta, not with the size of the project contract.

For example, Claude can accept a checkpoint, allowlist, environment boundary,
and evidence recipe once. Subsequent Codex handoffs ask whether any of those
watched conditions changed. If none changed, the earlier acceptance remains
valid; Claude does not reproduce the checklist.

## Intent persists until something material changes

The same exception-based rule applies to communication with the human owner.
Natural language can clearly express approval, preference, urgency, trust, or a
working boundary without being rewritten as a formal command. Once that intent
is reasonably clear, Relay should preserve it as standing direction and keep
work moving.

A checklist should therefore behave as a **watchlist**:

- remember the accepted baseline, scope, and authorization;
- monitor the listed assumptions and constraints;
- notify the human when one materially changes;
- explain the change and the smallest decision it now requires; and
- never ask the human to reverify unchanged checklist items.

Ask again only when new authority is genuinely required: the scope expands in a
meaningful way, an action becomes destructive or difficult to reverse, evidence
conflicts with the standing direction, a consequential choice cannot be safely
inferred, or the human explicitly withdraws or changes the earlier instruction.

The desired interaction is conversational rather than ceremonial. Relay should
translate clear human intent into operational state internally; the human
should not have to learn the protocol's formal vocabulary to make progress.

## Capable peers, not duplicated labor

Relay should assume that participating coding agents are capable peers with
substantially overlapping abilities. Cross-agent communication exists primarily
because they may hold different local context, active-work knowledge, tool
access, or assigned responsibility—not because every agent needs another agent
to redo its reasoning.

The default exchange is a lightweight collision check:

> This is what I am about to do. Does it conflict with active work, a changed
> constraint, or context you have that I do not?

The answer is `NO CONFLICT` or exceptions only. Each agent remains responsible
for normal self-checking and execution within its assigned scope.

Relay distinguishes that from an **independent audit**, which deliberately asks
another agent to examine work closely against explicit evidence and acceptance
criteria. Independent audits remain valuable at consequential boundaries, but
they must be requested intentionally. A heads-up, watchlist check, or conflict
question must not accidentally expand into a full critique, duplicate code
review, or parallel implementation.

This allows agents to contribute their different strengths while avoiding the
cost and friction of performing substantially the same task multiple times.

## The human can see and steer the conversation

OKF-compatible files are the durable agent channel, not the intended human
interface. Relay must render the exchange as a calm, understandable conversation
that lets the project owner observe what the agents know, see where they differ,
and intervene without reading YAML or carrying messages manually.

The human view should provide:

- a chronological conversation timeline with clear speaker and role labels;
- compact plain-language messages, with canonical files and technical evidence
  available on demand rather than expanded by default;
- visible distinctions between a heads-up, conflict check, decision request,
  independent audit, resolution, and cleanup event;
- a persistent **Needs you** marker containing only the smallest current
  decision and why it matters;
- clear `NO CONFLICT`, changed-condition, blocked, resolved, and superseded
  states;
- the accepted baseline and active watchlist without repeatedly presenting them
  for approval;
- the ability for the human to reply naturally, correct a misunderstanding,
  redirect scope, approve, reject, or pause; and
- a trace from each consequential statement to its source, resulting action,
  and final resolution.

The interface should not turn every agent message into a notification. Ordinary
peer coordination remains visible in the timeline but interrupts the human only
for a material change or genuine decision. The desired feeling is being present
and informed without being made responsible for routing the conversation.

A compact conversation card can use this shape:

```text
Codex → Claude · Conflict check
Planning to port the approved color system in an isolated six-file worktree.

Claude · No conflict
Accepted checkpoint and scope still hold.

Needs you · 1 decision
The requested scope now includes a seventh file. Approve the expansion?

[Why this changed] [View evidence] [Reply naturally]
```

Possible CLI vocabulary, subject to testing:

```text
relay inbox
relay ask
relay reply
relay resolve
relay promote
relay status
relay tidy
```

## Cleanup is part of the protocol

Shared project knowledge decays. Completed tasks remain marked current,
temporary findings look permanent, source files move, two agents preserve
different versions of the same decision, and low-value conversation begins to
crowd out the facts an incoming Codex session actually needs.

Relay therefore ends meaningful exchanges with a cleanup stage:

1. Promote the lasting result into current status, a durable decision, or a
   reusable knowledge concept.
2. Mark answered messages resolved and link the resolution.
3. Mark replaced claims superseded without silently rewriting history.
4. Archive or remove routine chatter and obsolete temporary instructions.
5. Validate source paths, links, confidence, current-task accuracy, duplicate
   concepts, document drift, and privacy boundaries.
6. Rebuild the smallest orientation set required by the next agent.

Use a lightweight cleanup at meaningful handoffs and a deeper audit before
introducing a new agent, starting a consequential port, or preparing a release.
The goal is not to preserve everything. It is to preserve trustworthy current
context and enough linked history to explain how it became true.

## Demonstration

A strong demonstration uses BouGPT and Medusa rather than a synthetic chat:

1. Codex audits a real UI problem and opens a source-backed proposal.
2. Claude identifies unsafe scope or missing evidence and records a
   contradiction or bounded clarification request.
3. Codex revises the task contract.
4. A fresh-context worker implements it in an isolated worktree.
5. An independent reviewer finds a concrete defect and requests correction.
6. Maryann sees the complete lineage and approves or rejects the result.
7. Relay promotes the lasting decision and tidies the completed exchange.

The visible Medusa improvement supplies the emotional payoff; the Relay
timeline reveals the coordination system that made it safe and repeatable.

## Relationship to BouGPT

BouGPT remains its own product and hackathon entry. Relay does not replace it.

- **BouGPT** is a specialist suite for auditing and improving product polish.
- **Relay** is the general coordination and continuity layer through which
  different agents can plan, challenge, execute, review, and hand off work.
- **Medusa** is the first real application proving both systems under active
  development constraints.

BouGPT can remain Relay's first customer and strongest case study without
forcing both products into one identity or one submission.

## Hackathon framing

Category: Developer Tools / agentic workflows.

Hackathon question:

> How do I bring Codex safely into a project I have already been building for
> months with another coding agent—without replaying months of chats, missing
> important decisions, or undoing active work?

For this submission, Codex introduction is the primary use case. Broader
cross-agent and vendor-neutral applications are credible extensions, but they
should not dilute the concrete story the demonstration can prove.

The claim is not that Markdown files are novel. The claim is that Relay turns
repo-local project knowledge into a working, governed Codex-onboarding protocol
with validation, lifecycle, progressive context loading, cleanup, safety gates,
and a coherent human review experience.

The submission should measure at least one concrete outcome, such as:

- time required for a fresh agent to become productive;
- context supplied to a new agent compared with replaying full history;
- stale or conflicting claims detected automatically;
- unsafe changes prevented by checkpoint or allowlist enforcement; or
- defects found through independent handoff review before human approval.

## Risks to avoid

- Becoming a generic memory folder with a new name.
- Requiring every agent to read every document.
- Preserving so much conversation that current truth becomes harder to find.
- Claiming vendor neutrality without demonstrating at least two independent
  agent environments.
- Automating agent actions so aggressively that the human loses authorship or
  control.
- Turning a comprehensive safety checklist into a prompt that causes every
  receiving agent to reproduce the entire project state.
- Requiring a human to repeat clear approval in formal language or reconfirm
  unchanged conditions at every stage.
- Treating every peer conflict check as a request for exhaustive review and
  duplicating work that a capable sending agent already performed.
- Starting a second large implementation before BouGPT's submission path is
  secure.

## Next decision

Preserve and continue using the protocol while BouGPT ships. In parallel, scope
Relay as a small, independently runnable developer tool whose first milestone is
schema validation plus a visual inbox/timeline over the existing real exchanges.
Do not require a new repository or final product name until that boundary is
clear.
