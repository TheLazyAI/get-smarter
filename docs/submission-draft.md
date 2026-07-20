# Get Smarter submission draft

## Short description

Get Smarter gives a new AI coding agent the briefing before it touches an
established project. It preserves the owner's existing agent instructions,
finds only open repository messages addressed to the incoming agent, and makes
resolution visible to the next session—without requiring the owner to copy
context between agents.

## What was built

The TypeScript CLI installs preview-first pointers into conventional Codex,
Claude, and Gemini project instruction files. All three point to the same
repository-native Relay coordination records. A shared scanner validates those
records and filters them by audience and status. Resolution is preview-first,
confined to the coordination directory, and removes completed work from later
briefings. A doctor command reports malformed records rather than guessing.

The public Lantern fixture demonstrates the complete lifecycle without private
project data. The real origin evidence came from BouGPT and Medusa, including a
cold Antigravity/Gemini session that found Claude's briefing after the owner
said only “hello.” Get Smarter did not modify Medusa for this submission slice.

## Codex and GPT-5.6

Codex with GPT-5.6 inspected the existing BouGPT records read-only, reconciled
Claude's project-specific context with the product boundary, implemented the
scanner and CLI, and built the automated tests and privacy-safe fixture. The
agents exchanged asymmetric context through repository records—the exact
workflow the project demonstrates.

## Judge commands

```text
npm run demo
npm run check
```

Node.js 24 or newer is required. There are no dependencies to install.

## Three-minute video outline

### 0:00–0:30 — The problem

Maryann: “I had spent months building a project with Claude. Bringing in a new
agent was exciting, but frightening: it could miss decisions, collide with
active work, or undo progress, and I became the messenger between agents.”

Show the Get Smarter repository and the one-line promise in the README.

### 0:30–1:05 — The prepared project

Show Lantern's `PROJECT_STATUS.md`, `DECISIONS.md`, and three coordination
records. Point out that Codex and Claude have different open messages and that
one older message is already resolved.

Run:

```text
node src/cli.ts inbox examples/existing-project --agent Codex
```

Explain that the scanner returns one relevant path, not a dump of project
history and not an instruction inferred from arbitrary prose.

### 1:05–1:45 — Safety and lifecycle

Run `npm run demo`. Narrate the one-item → resolution → zero-item lifecycle and
the clean doctor result. Mention that the demo works on a temporary copy and
the resolver cannot write outside `okf/coordination/`.

Briefly show `init` preview and the preserved existing instructions. Mention
that Codex, Claude, and Gemini use the same prepared-repository model.

### 1:45–2:20 — Real evidence

Tell the cold Gemini story: Claude prepared the isolated repository, history
was cleared, Maryann said only “hello,” and Gemini found the briefing and open
message without copy/paste courier work. Clarify that this proves the portable
instruction-file layer, not a custom Antigravity hook.

### 2:20–2:45 — Codex role and verification

Run `npm run check` and show the passing tests. Explain that Codex with GPT-5.6
implemented the scanner and safety tests after reading the Claude-built
project's durable context—the product dogfooded its own collaboration model.

### 2:45–3:00 — Close

“Get Smarter does not make the model more intelligent. It makes an already
capable agent smarter about this project—before it can move the project
backward.”

## Remaining submission actions

- Sync the canonical `bougpt/get-smarter` directory into the existing
  independent submission repository without creating a new Git repository.
- Confirm repository visibility and license on the submission remote.
- Record and publish a public YouTube video under three minutes with audio.
- Add the final public repository and video links to Devpost.
- Submit the required Codex `/feedback` session ID.
- Run the two judge commands once from the exact submitted revision.
