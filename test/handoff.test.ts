import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { loadHandoff, renderHandoff } from "../src/handoff.ts";

test("loads and renders the PORT_02 evidence workflow", async () => {
  const loaded = await loadHandoff("examples/port-02/handoff.json");
  const output = renderHandoff(loaded);

  assert.equal(loaded.handoff.messages.length, 5);
  assert.match(output, /PORT_02_COLOR_SYSTEM/);
  assert.match(output, /Standing watchlist/);
  assert.match(output, /Containment: 6\/6 allowlisted paths changed/);
  assert.match(output, /needs authorized maintainer/);
  assert.match(output, /Relay does not execute it/);
});

test("rejects executable records with unresolved unknowns", async () => {
  const directory = await mkdtemp(join(tmpdir(), "relay-handoff-"));
  const record = JSON.parse(await readFile("examples/port-02/handoff.json", "utf8"));
  record.mode = "executable";
  record.unknowns = [{
    field: "approval",
    reason: "missing",
    sourcePaths: ["docs/case-studies/port-02-source-record.md"],
  }];
  record.messages = record.messages.map((message: Record<string, unknown>) => ({
    ...message,
    timestamp: "2026-07-16T00:00:00.000Z",
  }));
  const path = join(directory, "handoff.json");
  await writeFile(path, JSON.stringify(record));

  await assert.rejects(
    loadHandoff(path),
    /executable handoffs cannot contain unresolved unknowns/,
  );
});

test("rejects changed paths outside the accepted PORT_02 allowlist", async () => {
  const directory = await mkdtemp(join(tmpdir(), "relay-handoff-"));
  const record = JSON.parse(await readFile("examples/port-02/handoff.json", "utf8"));
  record.portEvidence.changedPaths.push("medusa/dashboard/components/Outside.tsx");
  const path = join(directory, "handoff.json");
  await writeFile(path, JSON.stringify(record));

  await assert.rejects(loadHandoff(path), /port containment mismatch/);
});

test("requires the complete execution contract once unknowns are settled", async () => {
  const directory = await mkdtemp(join(tmpdir(), "relay-handoff-"));
  const record = JSON.parse(await readFile("examples/port-02/handoff.json", "utf8"));
  record.mode = "executable";
  record.unknowns = [];
  record.messages = record.messages.map((message: Record<string, unknown>) => ({
    ...message,
    timestamp: "2026-07-16T00:00:00.000Z",
  }));
  const path = join(directory, "handoff.json");
  await writeFile(path, JSON.stringify(record));

  await assert.rejects(loadHandoff(path), /executionContract must be an object/);
});
