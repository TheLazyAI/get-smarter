# Lantern decisions

## D-001 — Preserve export ordering

Status: accepted

Generated exports retain their existing stable ordering. Unrelated tasks must
not rewrite `src/export.ts`.
