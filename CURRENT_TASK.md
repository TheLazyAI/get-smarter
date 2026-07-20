# Current task

Updated: 2026-07-20

## Objective

Ship Get Smarter as a judge-runnable OpenAI Build Week Developer Tools entry by
2026-07-21 17:00 PT.

## One-sentence promise

Bring a new AI coding agent into an existing project without starting over or
making the human carry context between agents.

## Current checkpoint

- The bounded onboarding loop, public fixture, preview-first instruction
  adapters, preview-first message authoring, deterministic demo, and fourteen
  focused tests are implemented.
- The public repository is live and a fresh clone has passed `npm run demo` and
  `npm run check` without dependency installation.
- Feature development is frozen for submission. Do not expand `doctor`, build
  native hooks, or start broader cleanup automation before the deadline.

## Immediate next actions

1. Run one controlled three-chat cold-start comparison using fresh Codex,
   Claude, and Gemini conversations and the exact same read-only prompt.
2. Replace the rejected text-heavy video cut with a narration-first edit that
   shows the real demo and explicitly explains Codex with GPT-5.6.
3. Finish the Devpost fields, public video link, and required `/feedback`
   session ID, then run the final published-commit check.

## Required working loop

1. A public fixture represents an established project with durable decisions,
   active work, and addressed coordination messages.
2. One shared scanner parses the repository-local messages and returns only the
   open items addressed to the selected agent.
3. Preview-first adapters connect the scanner to each agent's conventional
   project instruction file without replacing existing instructions.
4. A fresh agent session receives the relevant briefing automatically.
5. Resolving a message removes it from subsequent startup briefings.
6. `doctor` catches malformed structured handoffs without interpreting
   arbitrary prose as an instruction. Stale and unaddressed diagnostics are
   post-submission work.

## Must ship

- Shared source-grounded scanner with proper frontmatter parsing.
- Project-local instruction adapter generation for Codex, Claude, and Gemini;
  preview before write, explicit trust instructions, and reversible marked
  changes. Native surface-specific hooks are optional optimizations.
- Public fixture and one-command deterministic demonstration.
- Focused automated tests for audience filtering, status filtering, malformed
  messages, configuration preservation, and resolved-message disappearance.
- README with installation, supported platforms, sample data, judge commands,
  limitations, and the exact role of Codex with GPT-5.6.
- Sanitized BouGPT/Medusa case study as real-world evidence.
- Public sub-three-minute YouTube demonstration and complete Devpost entry.
- A Codex `/feedback` session ID from the session containing most core work.

## Stretch only

- Native editor or agent hooks. The conventional instruction-file path already
  has a successful cold Antigravity/Gemini test; do not split the product into
  editor-specific workflows or delay submission for a native hook.
- Broader cleanup automation, API-agent integration, UI, analytics, message
  authoring interface, and autonomous merging.
- Stale and unaddressed-message diagnostics beyond the implemented malformed
  record checks.

## Stop conditions

- Do not touch Medusa without an addressed Get Smarter message to Claude.
- Do not modify global agent settings for the judge path.
- Do not claim an adapter or fresh-session behavior that has not been tested.
- Do not import private BouGPT or Medusa runtime data into the public fixture.
- Do not build a replacement chat application or expand beyond the runnable
  onboarding loop before submission.

## Submission gate

- Working project and Developer Tools category.
- Public repository with relevant license, or private repository shared with
  `testing@devpost.com` and `build-week-event@openai.com`.
- README provides installation, supported platforms, sample data, and a way to
  test without rebuilding from scratch.
- Public YouTube video is under three minutes and its audio explains how Codex
  and GPT-5.6 were used.
- Devpost description explains the real user problem, working flow, limitations,
  and BouGPT/Medusa origin evidence.
- Submission includes the required Codex `/feedback` session ID.
