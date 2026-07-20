import assert from "node:assert/strict";
import { access, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { installGetSmarter, uninstallGetSmarter } from "../src/install.ts";

test("previews installation without changing the target", async () => {
  const target = await mkdtemp(join(tmpdir(), "get-smarter-install-"));
  await writeFile(join(target, "CLAUDE.md"), "# Existing Claude rules\n", "utf8");

  const result = await installGetSmarter(target);

  assert.equal(result.applied, false);
  assert.deepEqual(result.updated, ["CLAUDE.md"]);
  assert.deepEqual(result.created.sort(), ["AGENTS.md", "GEMINI.md", "okf/coordination/.gitkeep"]);
  assert.equal(await readFile(join(target, "CLAUDE.md"), "utf8"), "# Existing Claude rules\n");
});

test("installs idempotent scanner-backed startup pointers", async () => {
  const target = await mkdtemp(join(tmpdir(), "get-smarter-install-"));
  await writeFile(join(target, "CLAUDE.md"), "# Existing Claude rules\n", "utf8");

  await installGetSmarter(target, true);
  const second = await installGetSmarter(target, true);
  const claude = await readFile(join(target, "CLAUDE.md"), "utf8");
  const agents = await readFile(join(target, "AGENTS.md"), "utf8");
  const gemini = await readFile(join(target, "GEMINI.md"), "utf8");

  assert.match(claude, /# Existing Claude rules/);
  assert.equal(claude.match(/<!-- get-smarter:start -->/g)?.length, 1);
  assert.match(claude, /--agent Claude/);
  assert.match(agents, /--agent Codex/);
  assert.match(gemini, /--agent Gemini/);
  assert.deepEqual(second.unchanged.sort(), ["AGENTS.md", "CLAUDE.md", "GEMINI.md", "okf/coordination/.gitkeep"]);
  await access(join(target, "okf", "coordination", ".gitkeep"));

  const removalPreview = await uninstallGetSmarter(target);
  assert.deepEqual(removalPreview.updated.sort(), ["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);
  assert.match(await readFile(join(target, "CLAUDE.md"), "utf8"), /get-smarter:start/);

  await uninstallGetSmarter(target, true);
  assert.equal(await readFile(join(target, "CLAUDE.md"), "utf8"), "# Existing Claude rules\n");
  assert.doesNotMatch(await readFile(join(target, "AGENTS.md"), "utf8"), /get-smarter:start/);
  await access(join(target, "okf", "coordination", ".gitkeep"));
});
