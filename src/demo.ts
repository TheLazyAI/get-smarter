import { cp, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { renderDoctor, renderInbox, resolveMessage, scanInbox } from "./scanner.ts";

const source = resolve("examples/existing-project");
const temporaryRoot = await mkdtemp(join(tmpdir(), "get-smarter-demo-"));
const project = join(temporaryRoot, "existing-project");
await cp(source, project, { recursive: true });

console.log("GET SMARTER — COLD INTRODUCTION DEMO\n");
const before = await scanInbox(project, "Codex");
console.log(renderInbox(before));
if (before.messages.length !== 1) throw new Error("demo fixture must contain exactly one open Codex item");

console.log("\nResolving the addressed message...\n");
console.log(await resolveMessage(project, before.messages[0].path, "Accepted bounded plan", true));

console.log("\nNext introduction\n");
const after = await scanInbox(project, "Codex");
console.log(renderInbox(after));
console.log(`\n${renderDoctor(after)}`);

if (after.messages.length !== 0 || after.issues.length !== 0) {
  throw new Error("resolved work must disappear and fixture must remain valid");
}
