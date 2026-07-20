# Get Smarter project status

Updated: 2026-07-20

## Working now

- Get Smarter is the single current product and repository name. OKF is the
  underlying open Markdown format, not a separate product or workflow claim.
- The product promise now explicitly centers owner confidence: safely using a
  newly discovered agent capability in a months-old project without requiring
  formal development expertise, risking regression, or carrying messages
  between agents.
- The first runnable CLI vertical slice validates and renders PORT_02's real,
  sanitized BouGPT-to-Medusa integration handoff: artifact revision, accepted
  baseline and candidate, exact six-file containment, sourced timeline,
  standing watchlist, and exception-only maintainer response contract.
- The first complete public introduction loop is now implemented. A shared
  scanner reads structured coordination Markdown, validates required fields,
  filters by open status and selected audience, previews bounded resolution,
  and removes resolved work from the next introduction.
- `examples/existing-project` is a public fictional project with durable
  decisions, active work, separate Codex and Claude messages, and a resolved
  historical message. `npm run demo` copies it to a temporary directory and
  proves the full lifecycle without modifying the fixture.
- `get-smarter inbox`, `resolve`, and `doctor` are wired into the CLI. Ten tests
  pass, including audience/status filtering, malformed records, preview safety,
  path containment, and resolved-message disappearance.
- The public repository is live at `https://github.com/TheLazyAI/get-smarter`.
  A fresh clone of published commit `e0e4a25` passed all ten tests and the
  deterministic judge demo without installing dependencies.
- A tested `get-smarter init` slice now previews before writing, preserves and
  appends scanner-backed startup pointers to existing `AGENTS.md`, `CLAUDE.md`,
  and `GEMINI.md`, and creates the shared `okf/coordination/` directory. This
  closes the fresh-session discovery gap without creating a second inbox.
- After two cold sessions independently flagged unexplained hook context, the
  installed block now identifies `get-smarter init` as its provenance, limits
  its authority to the current project root, explicitly disclaims global hooks
  and external inboxes, and requires unapproved external paths to remain
  untrusted. Inbox output also labels its source as project-local.
- Dogfooding exposed that outbound coordination was still instructions-only:
  agents had to hand-author frontmatter and rely on `doctor` afterward. The
  preview-first `get-smarter send` command now generates a schema-valid,
  project-local message, validates attached source paths, and refuses
  overwrites before notifying the addressed agent.
- `examples/port-03-medusa-color/task.md` is the first real pending-task package:
  it points to candidate `54db526`, reuses passing evidence, watches only for
  allowlisted-file or baseline drift, and preserves unrelated active work.
- BouGPT source was inspected read-only and reduced to a repository-local
  privacy-screened evidence record with source digests. Get Smarter does not import
  BouGPT at runtime and has no path that executes the Medusa integration.
- Executable-mode records are structurally rejected when they retain unknowns
  or omit the artifact, approval, target, checkpoint, allowlist, translation,
  risk, verification, isolation, or authorization contract. This does not yet
  create or manage a worktree.
- One fresh Codex session successfully recovered the objective, boundaries,
  clean working-tree state, and unbuilt capabilities from the canonical
  orientation files. This is a single manual onboarding data point, not yet a
  repeatability or CLI claim.
- The first versioned protocol slice now defines the read-only `GROUND` phase.
- A manually exercised, repository-backed coordination process exists in the
  BouGPT project.
- Claude and Codex independently mapped the safe-introduction workflow and
  substantially agreed on resident/guest context, collision checks, watchlists,
  isolation, revision-bound approval, human authority, and cleanup.
- Real evidence includes an unsafe color strategy being rejected, dirty-file
  overlap being caught, an accepted checkpoint being established, and a fresh
  Codex worker operating in an isolated worktree.
- The next repeatability check is a controlled three-chat cold start: fresh
  Codex, Claude, and Gemini conversations receive the same read-only question.
  The comparison records what each agent recovered, which sources it used,
  whether it identified the submission priority, and whether it changed files.

## Not built yet

- The broader Get Smarter CLI (full Codex grounding, repository-wide `check`,
  status lifecycle, and `tidy`); the current bounded commands are `handoff`,
  `init`, `uninstall`, `inbox`, `resolve`, and `doctor`.
- Codex onboarding plugin or skill.
- Repository-wide Get Smarter schema validation and cleanup engine; the handoff slice
  performs deterministic record, source-link, revision, and containment checks.
- Stale and unaddressed-message diagnostics; `doctor` currently catches malformed
  records only.
- Final submission video and Devpost entry. The earlier text-heavy video cut was
  rejected; the replacement starts from a shorter narration-first paper edit.

## Important boundaries

- Get Smarter is independent from BouGPT. BouGPT/Medusa remains the origin case
  study and should not be imported as a runtime dependency.
- OKF is the underlying open format; Get Smarter owns the workflow and tooling
  layered on it.
- Codex is the primary incoming agent for Build Week. Gemini has one cold-start
  data point; the controlled three-chat comparison is still pending.
- The original coordination records remain in BouGPT. Snapshots under
  `docs/origin/` preserve provenance for this repository.
