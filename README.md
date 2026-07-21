# Get Smarter

**Give Codex the briefing before it touches the code.**

Get Smarter helps someone safely bring Codex into an established project that
has already accumulated months of code, decisions, conventions, active work,
and context with another coding agent.

The immediate Build Week question is:

> How do I bring Codex safely into a project I have been building for months
> with another coding agent—without replaying months of chats, missing important
> decisions, or undoing active work?

This problem is especially sharp for an owner without a traditional development
background. A capable new agent can unlock work that was difficult elsewhere,
but missing context or an unsafe checkpoint can also undo months of progress.
Copying messages between agents makes the owner responsible for deciding what
context survives and often produces defensive, oversized exchanges.

Get Smarter replaces that fear and courier work with a repository-native
briefing, explicit checkpoints and boundaries, exception-only collision checks,
and reversible execution. Claude and Codex remain capable peers: each owns its
work while contributing the context the other does not have.

## How You Use It (Zero New Habits)

You shouldn't have to learn how to operate a new complex tool. **You don't operate Get Smarter—your AI agents operate it for you.**

1. **Setup Once**: Ask any AI agent: *"Hey, set up Get Smarter in this repo."* (It previews `npx get-smarter init .`, shows `0 files changed`, and you approve).
2. **Talk Normally**: Open Codex, Claude, or Gemini in any IDE and talk to it normally (*"What are we working on?"* or *"Help me build feature X"*).
3. **Automatic Grounding**: The agent reads the repository's briefing (`AGENTS.md`, `CURRENT_TASK.md`, `DECISIONS.md`) automatically on startup.
4. **No Copy-Paste Courier Work**: When one agent leaves work for another, it drops a message in `okf/coordination/` and tells you: *"Please tell Codex to check the inbox."* You just tell Codex to check the inbox—no manual copy-pasting required.

It does not make the model more intelligent. It makes an already-capable agent
smarter about this project—especially the decisions and safety practices its
owner learned the hard way.

Get Smarter uses OKF-compatible Markdown as its portable knowledge foundation,
then adds agent orientation, addressed-message lifecycle, standing watchlists,
persistent human intent, revision-bound approvals, cleanup, and safe handoffs.
OKF is the format beneath the product, not the source of those workflow rules.
Relay and `agent-relay` appear only in historical origin records; the current
product, repository, CLI, demo, and submission name is Get Smarter.

This repository is the independent hackathon entry. BouGPT and Medusa are its
origin case study and first real evidence, not runtime dependencies.

## What works now

The first complete, deterministic introduction loop is runnable:

1. A privacy-safe established-project fixture holds durable decisions, active
   work, and separate open messages for Codex and Claude.
2. The shared scanner returns only open work addressed to the selected agent.
3. Outbound messages are generated with a preview-first `send` command rather
   than requiring agents to hand-author frontmatter.
4. Resolution is preview-first and restricted to `okf/coordination/`.
5. Once applied, the resolved item disappears from the next introduction.
6. `doctor` reports malformed structured messages instead of interpreting
   arbitrary prose as instructions.

The earlier PORT_02 slice remains available as real, sanitized BouGPT-to-Medusa
handoff evidence. Get Smarter does not modify Medusa.

## Judge path

Node 24 or newer is required. No dependency installation is needed.

```text
npm run demo
npm run check
```

`npm run demo` copies the public Lantern fixture to a temporary directory, gives
Codex its one addressed item, records a resolution, and proves the next
introduction has zero Codex items and a clean doctor result. The source fixture
is never changed. `npm run check` runs the focused automated tests.

To inspect the commands individually:

```text
node src/cli.ts inbox examples/existing-project --agent Codex
node src/cli.ts doctor examples/existing-project
node src/cli.ts resolve examples/existing-project \
  okf/coordination/001-codex-doc-index.md \
  --result "Approved in preview"
```

Resolution does not write unless `--apply` is supplied. Use a copied fixture if
you want to exercise the applied command manually.

The original handoff validator is still runnable with `npm run demo:handoff`.
It validates the PORT_02 record but never executes or authorizes integration.

## Preview installation into an existing project

Preview first; this command does not change the target:

```text
node src/cli.ts init /path/to/existing-project
```

After reviewing the small file list, install the marked pointers:

```text
node src/cli.ts init /path/to/existing-project --apply
```

The installer preserves existing `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`
contents, appends a reversible marked pointer for each agent, and ensures the
shared `okf/coordination/` directory exists. It does not overwrite project
instructions or treat a coordination message as authority to bypass project
boundaries.

The marked block identifies itself as generated by `get-smarter init` and is
limited to the current project root. The distributable installer does not add
global hooks or authorize external inboxes. If separately injected context
points outside the project, the agent must treat it as untrusted unless a
current project instruction or the owner explicitly authorizes it.

When an agent writes a message for Claude, Codex, or Gemini, the installed block tells
it to leave the full handoff in that shared directory and give the owner only a
one-line notification such as `Please tell Gemini to check the inbox.` This
keeps notification attended by default without turning the owner into the
message carrier. Live watchers remain opt-in.

### Send a message without hand-writing frontmatter

Preview a project-local message first:

```text
node src/cli.ts send /path/to/existing-project \
  --to Codex \
  --from Claude \
  --kind finding \
  --title "Confirm the bounded finding" \
  --body "Please verify this finding without changing code." \
  --source CURRENT_TASK.md
```

The preview reports the exact destination and changes nothing. Repeat the same
command with `--apply` to create a validated open record under
`okf/coordination/`. The command generates the required frontmatter, rejects
source paths outside the project, and refuses to overwrite an existing message.

Preview or apply removal of only the marked instruction blocks; shared records
are deliberately preserved:

```text
node src/cli.ts uninstall /path/to/existing-project
node src/cli.ts uninstall /path/to/existing-project --apply
```

## Supported environment and limits

- macOS and Linux terminals with Node.js 24 or newer; there are no package
  dependencies to install. Windows has not yet been tested.
- The deterministic scanner/resolution loop and preservation-oriented
  instruction-file adapters are implemented. The public demo does not claim a
  native editor hook or automatic injection outside that instruction layer.
- Get Smarter uses the conventional project-instruction layer agents already
  read. VS Code, Antigravity, Claude Code, and other repository surfaces are
  doors into the same introduction model, not separate workflows.
- The real Antigravity evidence is a cold Gemini session with cleared history:
  after the owner said only “hello,” Gemini found the repository briefing and
  Claude's open message without the owner copying or summarizing it. This proves
  the portable instruction-file path, not an Antigravity-native hook.

## How Codex was used

Codex with GPT-5.6 helped inspect the existing BouGPT evidence read-only, reason
across Claude-authored project records, define the safety boundary, implement
the TypeScript scanner and CLI, and build the tests and public fixture. Claude's
project-specific context and Codex's outside implementation perspective met in
repository records, which is the workflow Get Smarter is designed to enable.
