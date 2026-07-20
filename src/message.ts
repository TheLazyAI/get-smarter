import { createHash } from "node:crypto";
import { access, mkdir, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

export interface NewMessageInput {
  author: string;
  audience: string;
  kind: string;
  title: string;
  body: string;
  sourcePaths?: string[];
}

export interface SendResult {
  project: string;
  path: string;
  recipient: string;
  applied: boolean;
}

function required(value: string, name: string): string {
  const trimmed = value.trim();
  if (trimmed === "") throw new Error(`${name} must be a non-empty string`);
  return trimmed;
}

function projectRelative(project: string, value: string): string {
  const candidate = required(value, "source path");
  if (isAbsolute(candidate)) throw new Error("source paths must be project-relative");
  const absolute = resolve(project, candidate);
  const relation = relative(project, absolute);
  if (relation === "" || relation.startsWith("..") || isAbsolute(relation)) {
    throw new Error("source paths must stay inside the project root");
  }
  return relation.split(sep).join("/");
}

function slug(value: string): string {
  return (
    value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 56) || "message"
  );
}

function renderMessage(input: Required<NewMessageInput>, timestamp: string): string {
  const sources = input.sourcePaths.length
    ? ["source_paths:", ...input.sourcePaths.map((path) => `  - ${JSON.stringify(path)}`)]
    : [];
  return [
    "---",
    'type: "coordination-message"',
    `kind: ${JSON.stringify(input.kind)}`,
    `title: ${JSON.stringify(input.title)}`,
    'status: "open"',
    `author: ${JSON.stringify(input.author)}`,
    "audience:",
    `  - ${JSON.stringify(input.audience)}`,
    `timestamp: ${JSON.stringify(timestamp)}`,
    ...sources,
    "---",
    "",
    input.body,
    "",
  ].join("\n");
}

export async function sendMessage(
  projectPath: string,
  values: NewMessageInput,
  apply = false,
  now = new Date(),
): Promise<SendResult> {
  const project = resolve(projectPath);
  await access(project);
  const input: Required<NewMessageInput> = {
    author: required(values.author, "author"),
    audience: required(values.audience, "audience"),
    kind: required(values.kind, "kind"),
    title: required(values.title, "title"),
    body: required(values.body, "body"),
    sourcePaths: (values.sourcePaths ?? []).map((path) => projectRelative(project, path)),
  };
  for (const path of input.sourcePaths) await access(join(project, path));

  const timestamp = now.toISOString();
  const date = timestamp.slice(0, 10);
  const fingerprint = createHash("sha256")
    .update(JSON.stringify([input.author, input.audience, input.kind, input.title, input.body, input.sourcePaths]))
    .digest("hex")
    .slice(0, 8);
  const path = `okf/coordination/${date}-${slug(input.title)}-${fingerprint}.md`;
  const absolute = join(project, path);
  const contents = renderMessage(input, timestamp);

  if (apply) {
    await mkdir(join(project, "okf", "coordination"), { recursive: true });
    await writeFile(absolute, contents, { encoding: "utf8", flag: "wx" });
  }
  return { project, path, recipient: input.audience, applied: apply };
}

export function renderSend(result: SendResult): string {
  return [
    `${result.applied ? "Sent" : "Send preview"}: ${result.path}`,
    `To: ${result.recipient}`,
    "Source: project-local okf/coordination/",
    result.applied ? "Message is open and ready for the addressed agent." : "No files changed. Re-run with --apply after reviewing this preview.",
  ].join("\n");
}
