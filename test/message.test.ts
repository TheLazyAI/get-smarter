import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { access, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import test from "node:test";

import { renderSend, sendMessage } from "../src/message.ts";
import { scanInbox } from "../src/scanner.ts";

const execFileAsync = promisify(execFile);

async function project(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "get-smarter-send-"));
  await writeFile(join(root, "CURRENT_TASK.md"), "# Current task\n", "utf8");
  return root;
}

const input = {
  author: "Claude",
  audience: "Codex",
  kind: "finding",
  title: "Confirm the cold-start finding",
  body: "Please verify the bounded finding without changing code.",
  sourcePaths: ["CURRENT_TASK.md"],
};

test("previews a valid project-local coordination message without writing", async () => {
  const root = await project();
  const result = await sendMessage(root, input, false, new Date("2026-07-20T20:30:00Z"));

  assert.equal(result.applied, false);
  assert.match(result.path, /^okf\/coordination\/2026-07-20-confirm-the-cold-start-finding-[a-f0-9]{8}\.md$/);
  assert.match(renderSend(result), /No files changed/);
  await assert.rejects(access(join(root, result.path)));
});

test("writes a scanner-valid addressed message and refuses to overwrite it", async () => {
  const root = await project();
  const now = new Date("2026-07-20T20:30:00Z");
  const result = await sendMessage(root, input, true, now);
  const contents = await readFile(join(root, result.path), "utf8");

  assert.match(contents, /type: "coordination-message"/);
  assert.match(contents, /source_paths:\n  - "CURRENT_TASK\.md"/);
  assert.deepEqual((await scanInbox(root, "Codex")).messages.map((message) => message.path), [result.path]);
  await assert.rejects(sendMessage(root, input, true, now), /EEXIST/);
});

test("rejects source paths outside the project root", async () => {
  const root = await project();
  await assert.rejects(
    sendMessage(root, { ...input, sourcePaths: ["../outside.md"] }),
    /inside the project root/,
  );
});

test("CLI send previews without writing", async () => {
  const root = await project();
  const { stdout } = await execFileAsync(process.execPath, [
    resolve("src/cli.ts"),
    "send",
    root,
    "--to",
    "Codex",
    "--from",
    "Claude",
    "--title",
    "CLI authoring proof",
    "--body",
    "Confirm the generated message contract.",
    "--source",
    "CURRENT_TASK.md",
  ]);

  assert.match(stdout, /Send preview: okf\/coordination\//);
  assert.match(stdout, /Source: project-local okf\/coordination\//);
  assert.match(stdout, /No files changed/);
  assert.equal((await scanInbox(root, "Codex")).messages.length, 0);
});
