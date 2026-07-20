#!/usr/bin/env node

import { loadHandoff, renderHandoff } from "./handoff.ts";
import { installGetSmarter, renderInstall, renderUninstall, uninstallGetSmarter } from "./install.ts";
import { renderSend, sendMessage } from "./message.ts";
import { renderDoctor, renderInbox, resolveMessage, scanInbox } from "./scanner.ts";

function usage(): string {
  return [
    "Usage:",
    "  get-smarter handoff <record.json>",
    "  get-smarter init <project-path> [--apply]",
    "  get-smarter uninstall <project-path> [--apply]",
    "  get-smarter inbox <project-path> --agent <name>",
    "  get-smarter send <project-path> --to <agent> --from <author> --title <text> --body <text> [--kind <kind>] [--source <path> ...] [--apply]",
    "  get-smarter resolve <project-path> <message.md> --result <text> [--apply]",
    "  get-smarter doctor <project-path>",
    "",
    "Introduces an agent to source-grounded project context and addressed work.",
  ].join("\n");
}

function sendOptions(args: string[]): {
  values: { audience: string; author: string; title: string; body: string; kind: string; sourcePaths: string[] };
  apply: boolean;
} {
  const values = { audience: "", author: "", title: "", body: "", kind: "message", sourcePaths: [] as string[] };
  let apply = false;
  for (let index = 0; index < args.length; index += 1) {
    const option = args[index];
    if (option === "--apply") {
      apply = true;
      continue;
    }
    const value = args[index + 1];
    if (!value || value.startsWith("--")) throw new Error(`${option} requires a value`);
    if (option === "--to") values.audience = value;
    else if (option === "--from") values.author = value;
    else if (option === "--title") values.title = value;
    else if (option === "--body") values.body = value;
    else if (option === "--kind") values.kind = value;
    else if (option === "--source") values.sourcePaths.push(value);
    else throw new Error(`unsupported send option: ${option}`);
    index += 1;
  }
  return { values, apply };
}

async function main(args: string[]): Promise<number> {
  try {
    if (args[0] === "handoff" && args.length === 2) {
      const loaded = await loadHandoff(args[1]);
      console.log(renderHandoff(loaded));
      return 0;
    }
    if (args[0] === "init" && (args.length === 2 || (args.length === 3 && args[2] === "--apply"))) {
      const result = await installGetSmarter(args[1], args[2] === "--apply");
      console.log(renderInstall(result));
      return 0;
    }
    if (args[0] === "uninstall" && (args.length === 2 || (args.length === 3 && args[2] === "--apply"))) {
      const result = await uninstallGetSmarter(args[1], args[2] === "--apply");
      console.log(renderUninstall(result));
      return 0;
    }
    if (args[0] === "inbox" && args.length === 4 && args[2] === "--agent") {
      const result = await scanInbox(args[1], args[3]);
      console.log(renderInbox(result));
      return result.issues.length === 0 ? 0 : 1;
    }
    if (args[0] === "send" && args.length >= 2) {
      const options = sendOptions(args.slice(2));
      console.log(renderSend(await sendMessage(args[1], options.values, options.apply)));
      return 0;
    }
    if (args[0] === "doctor" && args.length === 2) {
      const result = await scanInbox(args[1], "doctor");
      console.log(renderDoctor(result));
      return result.issues.length === 0 ? 0 : 1;
    }
    if (
      args[0] === "resolve" &&
      (args.length === 5 || (args.length === 6 && args[5] === "--apply")) &&
      args[3] === "--result"
    ) {
      console.log(await resolveMessage(args[1], args[2], args[4], args[5] === "--apply"));
      return 0;
    }
    console.error(usage());
    return 2;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`get-smarter: ${message}`);
    return 1;
  }
}

process.exitCode = await main(process.argv.slice(2));
