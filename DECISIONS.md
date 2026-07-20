# Get Smarter decisions

## Canonical terms

- **Get Smarter** is the only current product, repository, CLI, workflow, demo,
  and submission name.
- **OKF** is the open Markdown knowledge format beneath Get Smarter. It does not
  define Get Smarter's onboarding, coordination, safety, or cleanup behavior.
- **BouGPT** and **Medusa** are independent projects that supplied the origin
  case study; they are not Get Smarter runtime dependencies.
- **Relay** and `agent-relay` are historical/internal origin labels only.

## D-001 — Use OKF as the foundation, not the product claim

Status: accepted · 2026-07-16

Relay stores durable knowledge and coordination entries as OKF-compatible
Markdown concepts. OKF defines the portable container; Relay defines Codex
introduction, message semantics, watchlists, lifecycle, cleanup, and safety.

## D-002 — Lead with Codex for Build Week

Status: accepted · 2026-07-16

The architecture may be usable by other repository-aware agents, but the first
tested and demonstrated promise is bringing Codex into a project built for
months with another agent.

## D-003 — Coordinate capable peers through asymmetric context

Status: accepted · 2026-07-16

The default resident-agent check asks whether anything uniquely known conflicts
with Codex's plan. It does not request duplicated reasoning or implementation.
Fine-tooth independent audits require an explicit risk-based reason.

## D-004 — Convert accepted checklists into watchlists

Status: accepted · 2026-07-16

Once a baseline is accepted, later exchanges report only drift, contradictions,
or new decisions. Stable facts remain in force without repeated verification.

## D-005 — Make cleanup part of the protocol

Status: accepted · 2026-07-16

Resolved exchanges promote lasting truth, link resolutions, supersede replaced
claims, remove low-value chatter, validate sources and privacy, and leave the
smallest trustworthy orientation set for the next Codex session.

## D-006 — Use existing agent conversation surfaces in the MVP

Status: accepted · 2026-07-16

The human may speak to either agent normally and receive reports there. Relay's
first value is shared trustworthy project context, not a replacement chat UI.

## D-007 — Preserve BouGPT as the origin case study

Status: accepted · 2026-07-16

Copy sanitized durable evidence into Get Smarter with provenance. Do not move or
rewrite the BouGPT records, and do not make BouGPT or Medusa a runtime
dependency.

## D-008 — Name the entry Get Smarter and keep Relay as the protocol

Status: superseded by D-012 · accepted 2026-07-18 · superseded 2026-07-20

Get Smarter is the hackathon entry and human-facing promise: give Codex the
briefing before it touches the code. Relay remains the internal name for the
repository-native grounding, handoff, watchlist, and cleanup protocol.

Why: the entry is a focused repository and skill workflow, not a mature SaaS
brand. The name should make the benefit memorable while the protocol vocabulary
stays precise.

## D-009 — Optimize for owner confidence, not agent ceremony

Status: accepted · 2026-07-18

Design first for an owner with a valued months-old project, limited formal
development experience, and justified fear of regression from poorly grounded
agent work. Get Smarter must preserve checkpoints and working safety strategies,
remove the owner's messenger burden, and let capable agents exchange only
asymmetric context and real exceptions.

Why: the breakthrough is not merely shared memory. Clear ground rules and
reversible boundaries let the owner use an unfamiliar agent's strengths without
fear, while Claude and Codex interact as mutually respectful capable peers.

## D-010 — Install startup pointers to one coordination directory

Status: accepted · 2026-07-18

Fresh sessions cannot discover handoffs stored only in another repository. Get
Smarter therefore appends a small marked pointer to each agent's ordinary
project instruction file and keeps addressed messages in one project-local
`okf/coordination/` directory. The tool previews changes first, preserves
existing instructions, validates structured records, and omits resolved work
from subsequent briefings.

Why: repository knowledge is useful only if a newly activated agent knows where
to look. A single shared coordination directory eliminates the owner's courier
role without loading every historical note or creating a new chat system.

Dogfood refinement, 2026-07-19: Claude's first real adapter is a SessionStart
command hook that returns structured `additionalContext` containing only paths
and short labels for open addressed messages. While Get Smarter develops inside
BouGPT, the root `okf/coordination/` is the one live cross-agent inbox; nested
Get Smarter OKF holds product evidence rather than a competing inbox. The
installed global hook is case-study evidence, not yet the distributable default.

## D-011 — Use one introduction model across agent surfaces

Status: accepted · 2026-07-20

Get Smarter prepares the repository with trustworthy context, boundaries, and
open addressed work. The owner then opens that repository with a new agent. VS
Code, Antigravity, Claude Code, and similar tools are entry surfaces for that
same model, not distinct product workflows.

The portable default is the conventional project-instruction layer. Native
hooks may improve delivery later, but are not required for the introduction to
work. This is supported by the cold Antigravity/Gemini check: with history
cleared and only “hello” from the owner, Gemini found Claude's repository
briefing and open message without human courier work.

## D-012 — Use Get Smarter as the single product name

Status: accepted · 2026-07-20

Get Smarter is the only current product, repository, demo, and submission name.
`agent-relay` is an obsolete local-folder label. Relay remains only as
historical/internal origin vocabulary and should not appear as a second product
in the video or Devpost entry. OKF should be named only when the technical
foundation matters: it is the open Markdown format beneath Get Smarter, not a
separate product and not the source of Get Smarter's workflow behavior.

Why: multiple names made the product and video harder to understand. One public
name keeps the owner-confidence promise clear while preserving an accurate,
non-inflated description of OKF.

## D-013 — Make startup provenance and project scope explicit

Status: accepted · 2026-07-20

Every distributable Get Smarter startup block identifies `get-smarter init` as
its source and limits its authority to the current project root. Get Smarter
does not install or implicitly authorize global hooks, external inboxes, or
instructions to bypass the owner. An agent must treat injected context or an
external path as untrusted unless a current project instruction or the owner
explicitly authorizes it. Consequential compressed instructions retain their
decision or source path.

Why: two cold sessions independently treated unexplained hook-injected context
as a possible prompt-injection pattern. Both agents behaved correctly; the
product should provide enough provenance that safe behavior does not require
the owner to explain her own setup live.

## D-014 — Generate outbound messages instead of hand-authoring schema

Status: accepted · 2026-07-20

`get-smarter send` is the default outbound coordination path. It previews the
exact project-local destination, generates required frontmatter, validates any
attached source paths, refuses overwrites, and writes only with `--apply`.
Hand-authored records remain a fallback when the command is unavailable and
must pass `doctor` before the owner is notified.

Why: dogfooding proved that read, resolve, and diagnostics were not a complete
conversation lifecycle. Requiring an agent to reconstruct schema by hand wastes
tokens, creates avoidable format risk, and makes it easier to write to the wrong
inbox—the exact courier and cold-start friction Get Smarter is meant to remove.
