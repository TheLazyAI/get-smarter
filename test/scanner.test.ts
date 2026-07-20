import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";

import { renderDoctor, renderInbox, resolveMessage, scanInbox } from "../src/scanner.ts";

const fixture = resolve("examples/existing-project");

async function copyFixture(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "get-smarter-scanner-"));
  const target = join(root, "project");
  await cp(fixture, target, { recursive: true });
  return target;
}

test("shows each agent only open work addressed to it", async () => {
  const project = await copyFixture();

  const codex = await scanInbox(project, "Codex");
  const claude = await scanInbox(project, "Claude");

  assert.deepEqual(codex.messages.map((message) => message.path), [
    "okf/coordination/001-codex-doc-index.md",
  ]);
  assert.deepEqual(claude.messages.map((message) => message.path), [
    "okf/coordination/002-claude-active-work.md",
  ]);
  assert.equal(codex.issues.length, 0);
  assert.match(renderInbox(codex), /Source: project-local okf\/coordination\//);
});

test("previews resolution, applies it, and removes resolved work from the next introduction", async () => {
  const project = await copyFixture();
  const path = "okf/coordination/001-codex-doc-index.md";
  const before = await readFile(join(project, path), "utf8");

  const preview = await resolveMessage(project, path, "Owner approved the bounded plan");
  assert.match(preview, /No files changed/);
  assert.equal(await readFile(join(project, path), "utf8"), before);

  await resolveMessage(project, path, "Owner approved the bounded plan", true);
  const contents = await readFile(join(project, path), "utf8");
  assert.match(contents, /status: "resolved"/);
  assert.match(contents, /resolution: "Owner approved the bounded plan"/);
  assert.equal((await scanInbox(project, "Codex")).messages.length, 0);
});

test("doctor reports malformed coordination records", async () => {
  const project = await copyFixture();
  await writeFile(
    join(project, "okf", "coordination", "004-malformed.md"),
    "---\ntype: coordination-message\n---\nMissing required fields.\n",
    "utf8",
  );

  const result = await scanInbox(project, "Codex");
  assert.equal(result.issues.length, 1);
  assert.match(renderDoctor(result), /missing required field: kind/);
});

test("resolution cannot escape the coordination directory", async () => {
  const project = await copyFixture();
  await assert.rejects(
    resolveMessage(project, "README.md", "Should not be written", true),
    /inside okf\/coordination/,
  );
});
