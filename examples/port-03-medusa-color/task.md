# Get Smarter task — Integrate BouGPT PORT_03

> Historical origin evidence: this record predates the scanner-backed
> `okf/coordination/` loop and is not part of the judge demo.

status: ready
authorized: true
owner: Maryann
created: 2026-07-18T12:07:10Z

## Objective

Integrate the approved PORT_03 Medusa color harmonization candidate into the
active Medusa branch without disturbing unrelated active work.

## Exact candidate

- Target repository: external Medusa checkout (path intentionally omitted)
- Active branch: `main`
- Accepted baseline: `6541df857555e4d1543bb820f9d582d7f6c62299`
- Candidate: `54db526fb4b13c912a8faaa18d7925cd70c56217`
- Candidate branch: `bling/color-harmonization`
- Handoff: `ports/medusa/PORT_03_COLOR_HARMONIZATION/PORT_03_COLOR_HARMONIZATION.md`

The candidate is already committed, typechecked, visually checked at ordinary
and narrow widths, and contained to the five paths named in the handoff. Do not
repeat those checks unless the target state has materially changed.

## Watchlist

- The active checkout contains unrelated work. Do not stash, reset, clean,
  rewrite, or include it.
- Before integration, check only whether any of the five allowlisted candidate
  paths now have active changes or whether `main` moved away from the accepted
  baseline. If neither changed, use the clean fast-forward integration.
- If either condition changed, stop and report that one concrete exception.

## Done when

- The active Medusa `main` contains the exact candidate changes.
- Unrelated active work remains untouched.
- Record the resulting `main` commit in a copy of this task under
  `.get-smarter/archive/`, then return `.get-smarter/INBOX.md` to
  `No pending tasks.`
- Report only `INTEGRATED <commit>` or `BLOCKED <concrete exception>`.
