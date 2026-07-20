import { access, readFile, readdir, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

const MESSAGE_STATUSES = new Set(["open", "answered", "resolved", "blocked", "superseded"]);
const REQUIRED_FIELDS = ["type", "kind", "title", "author", "audience", "status", "timestamp"];

export interface CoordinationMessage {
  path: string;
  type: string;
  kind: string;
  title: string;
  author: string;
  audience: string[];
  status: string;
  timestamp: string;
}

export interface ScanIssue {
  path: string;
  message: string;
}

export interface ScanResult {
  project: string;
  agent: string;
  messages: CoordinationMessage[];
  issues: ScanIssue[];
}

interface ParsedFrontmatter {
  data: Record<string, unknown>;
  lines: string[];
  closingLine: number;
}

function scalar(value: string): unknown {
  const trimmed = value.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return trimmed;
    }
  }
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(contents: string): ParsedFrontmatter {
  const lines = contents.split(/\r?\n/);
  if (lines[0]?.trim() !== "---") throw new Error("missing opening frontmatter delimiter");
  const closingLine = lines.findIndex((line, index) => index > 0 && line.trim() === "---");
  if (closingLine === -1) throw new Error("missing closing frontmatter delimiter");

  const data: Record<string, unknown> = {};
  for (let index = 1; index < closingLine; index += 1) {
    const line = lines[index];
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;
    const match = line.match(/^([A-Za-z][A-Za-z0-9_-]*):(?:\s*(.*))?$/);
    if (!match) throw new Error(`invalid frontmatter line ${index + 1}`);
    const [, key, raw = ""] = match;
    if (raw.trim() !== "") {
      data[key] = scalar(raw);
      continue;
    }

    const values: unknown[] = [];
    while (index + 1 < closingLine) {
      const next = lines[index + 1];
      const item = next.match(/^\s+-\s+(.+)$/);
      if (!item) break;
      values.push(scalar(item[1]));
      index += 1;
    }
    data[key] = values;
  }
  return { data, lines, closingLine };
}

function requiredText(data: Record<string, unknown>, key: string): string {
  const value = data[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${key} must be a non-empty string`);
  }
  return value;
}

function audience(data: Record<string, unknown>): string[] {
  const value = data.audience;
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error("audience must be a non-empty list");
  }
  if (!value.every((item) => typeof item === "string" && item.trim() !== "")) {
    throw new Error("audience entries must be non-empty strings");
  }
  return value as string[];
}

function messageFrom(data: Record<string, unknown>, path: string): CoordinationMessage {
  for (const field of REQUIRED_FIELDS) {
    if (!(field in data)) throw new Error(`missing required field: ${field}`);
  }
  const type = requiredText(data, "type");
  if (type !== "coordination-message") throw new Error("type must be coordination-message");
  const status = requiredText(data, "status").toLowerCase();
  if (!MESSAGE_STATUSES.has(status)) throw new Error(`unsupported status: ${status}`);
  const timestamp = requiredText(data, "timestamp");
  if (Number.isNaN(Date.parse(timestamp))) throw new Error("timestamp must be an ISO date or timestamp");
  return {
    path,
    type,
    kind: requiredText(data, "kind"),
    title: requiredText(data, "title"),
    author: requiredText(data, "author"),
    audience: audience(data),
    status,
    timestamp,
  };
}

function addressedTo(message: CoordinationMessage, agent: string): boolean {
  const wanted = agent.trim().toLowerCase();
  return message.audience.some((entry) => {
    const candidate = entry.trim().toLowerCase();
    return (
      candidate === wanted ||
      candidate.startsWith(`${wanted} (`) ||
      candidate === "any session" ||
      candidate === "any agent" ||
      candidate === "all agents"
    );
  });
}

async function markdownFiles(directory: string): Promise<string[]> {
  try {
    return (await readdir(directory, { withFileTypes: true }))
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name)
      .sort();
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : undefined;
    if (code === "ENOENT") return [];
    throw error;
  }
}

export async function scanInbox(projectPath: string, agent: string): Promise<ScanResult> {
  if (agent.trim() === "") throw new Error("agent must be a non-empty string");
  const project = resolve(projectPath);
  await access(project);
  const directory = join(project, "okf", "coordination");
  const messages: CoordinationMessage[] = [];
  const issues: ScanIssue[] = [];

  for (const name of await markdownFiles(directory)) {
    const absolute = join(directory, name);
    const path = relative(project, absolute).split(sep).join("/");
    try {
      const parsed = parseFrontmatter(await readFile(absolute, "utf8"));
      const message = messageFrom(parsed.data, path);
      if (message.status === "open" && addressedTo(message, agent)) messages.push(message);
    } catch (error) {
      issues.push({
        path,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }
  return { project, agent, messages, issues };
}

export function renderInbox(result: ScanResult): string {
  const count = result.messages.length;
  const lines = [
    `${count} open item${count === 1 ? "" : "s"} for ${result.agent}`,
    "Source: project-local okf/coordination/",
  ];
  for (const message of result.messages) {
    lines.push("", `${message.title}`, `From: ${message.author}`, `Path: ${message.path}`);
  }
  if (result.issues.length > 0) {
    lines.push("", `Warning: ${result.issues.length} malformed message${result.issues.length === 1 ? "" : "s"}; run doctor.`);
  }
  return lines.join("\n");
}

export function renderDoctor(result: ScanResult): string {
  if (result.issues.length === 0) return "Get Smarter doctor: OK";
  return [
    `Get Smarter doctor: ${result.issues.length} issue${result.issues.length === 1 ? "" : "s"}`,
    ...result.issues.map((issue) => `- ${issue.path}: ${issue.message}`),
  ].join("\n");
}

function safeMessagePath(project: string, messagePath: string): string {
  if (isAbsolute(messagePath)) throw new Error("message path must be project-relative");
  const coordination = resolve(project, "okf", "coordination");
  const absolute = resolve(project, messagePath);
  const relation = relative(coordination, absolute);
  if (relation === "" || relation.startsWith("..") || isAbsolute(relation) || !absolute.endsWith(".md")) {
    throw new Error("message must be a Markdown file inside okf/coordination");
  }
  return absolute;
}

export async function resolveMessage(
  projectPath: string,
  messagePath: string,
  resolution: string,
  apply = false,
): Promise<string> {
  if (resolution.trim() === "") throw new Error("resolution must be a non-empty string");
  const project = resolve(projectPath);
  const absolute = safeMessagePath(project, messagePath);
  const contents = await readFile(absolute, "utf8");
  const parsed = parseFrontmatter(contents);
  const message = messageFrom(parsed.data, messagePath);
  if (message.status !== "open") throw new Error(`message is not open: ${message.status}`);

  const statusLine = parsed.lines.findIndex(
    (line, index) => index > 0 && index < parsed.closingLine && /^status:/.test(line),
  );
  if (statusLine === -1) throw new Error("message has no status line");
  const next = [...parsed.lines];
  next[statusLine] = 'status: "resolved"';
  next.splice(statusLine + 1, 0, `resolution: ${JSON.stringify(resolution.trim())}`);
  if (apply) await writeFile(absolute, next.join("\n"), "utf8");
  return `${apply ? "Resolved" : "Resolve preview"}: ${messagePath} -> ${resolution.trim()}${apply ? "" : "\nNo files changed. Re-run with --apply after reviewing this result."}`;
}
