import { access, readFile } from "node:fs/promises";
import { isAbsolute, relative, resolve } from "node:path";

const KINDS = new Set([
  "proposal",
  "decision-request",
  "contradiction",
  "reply",
  "finding",
  "resolution",
]);
const STATUSES = new Set(["open", "answered", "resolved", "superseded"]);
const MODES = new Set(["historical-evidence", "integration-handoff", "executable"]);

export interface HandoffMessage {
  id: string;
  kind: string;
  author: string;
  audience: string[];
  status: string;
  timestamp: string | null;
  summary: string;
  sourcePaths: string[];
  inReplyTo?: string;
}

export interface UnknownField {
  field: string;
  reason: string;
  sourcePaths: string[];
}

export interface Handoff {
  schemaVersion: number;
  id: string;
  title: string;
  mode: string;
  currentState: string;
  messages: HandoffMessage[];
  watchlist: Array<{
    condition: string;
    status: string;
    sourcePaths: string[];
  }>;
  unknowns: UnknownField[];
  nextAction: string;
  portEvidence: {
    artifact: string;
    artifactRevision: string;
    approvalWords: string;
    approvedAt: string;
    baselineCommit: string;
    candidateCommit: string;
    targetBranch: string;
    allowlist: string[];
    changedPaths: string[];
    verification: string[];
    outcome: string;
    targetBranchChanged: boolean;
    sourcePaths: string[];
  };
  responseContract: {
    blocked: string;
    completed: string;
  };
  executionContract?: {
    artifactPath: string;
    artifactRevision: string;
    approvalWords: string;
    approvedAt: string;
    targetRepository: string;
    checkpoint: string;
    allowlist: string[];
    branch: string;
    worktree: string;
    placementBehavior: string;
    survivalRules: string;
    retirementRules: string;
    riskStatement: string;
    verificationCommands: string[];
    browserStates: string[];
    authorizationWords: string;
    authorizedAt: string;
  };
}

export interface LoadedHandoff {
  handoff: Handoff;
  filePath: string;
  repository: string;
}

function object(value: unknown, label: string): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${label} must be an object`);
  }
  return value as Record<string, unknown>;
}

function text(value: unknown, label: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${label} must be a non-empty string`);
  }
  return value;
}

function strings(value: unknown, label: string): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${label} must be a non-empty array`);
  }
  return value.map((entry, index) => text(entry, `${label}[${index}]`));
}

function stringList(value: unknown, label: string): string[] {
  if (!Array.isArray(value)) throw new Error(`${label} must be an array`);
  return value.map((entry, index) => text(entry, `${label}[${index}]`));
}

function entries(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${label} must be a non-empty array`);
  }
  return value;
}

function sourcePaths(value: unknown, label: string): string[] {
  return strings(value, label).map((path) => {
    if (isAbsolute(path) || path.split("/").includes("..")) {
      throw new Error(`${label} must contain repository-relative paths`);
    }
    return path;
  });
}

function fullCommit(value: unknown, label: string): string {
  const commit = text(value, label);
  if (!/^[0-9a-f]{40}$/.test(commit)) {
    throw new Error(`${label} must be a full Git commit ID`);
  }
  return commit;
}

function sha256(value: unknown, label: string): string {
  const digest = text(value, label);
  if (!/^[0-9a-f]{64}$/.test(digest)) {
    throw new Error(`${label} must be a SHA-256 digest`);
  }
  return digest;
}

function parseHandoff(value: unknown): Handoff {
  const root = object(value, "handoff");
  if (root.schemaVersion !== 1) {
    throw new Error("schemaVersion must be 1");
  }

  const mode = text(root.mode, "mode");
  if (!MODES.has(mode)) throw new Error(`unsupported mode: ${mode}`);

  const ids = new Set<string>();
  const messages = entries(root.messages, "messages").map((value, index) => {
    const item = object(value, `messages[${index}]`);
    const id = text(item.id, `messages[${index}].id`);
    if (ids.has(id)) throw new Error(`duplicate message id: ${id}`);
    const kind = text(item.kind, `messages[${index}].kind`);
    const status = text(item.status, `messages[${index}].status`);
    if (!KINDS.has(kind)) throw new Error(`unsupported message kind: ${kind}`);
    if (!STATUSES.has(status)) throw new Error(`unsupported message status: ${status}`);
    const timestamp = item.timestamp === null
      ? null
      : text(item.timestamp, `messages[${index}].timestamp`);
    if (timestamp !== null && Number.isNaN(Date.parse(timestamp))) {
      throw new Error(`messages[${index}].timestamp must be an ISO timestamp`);
    }
    if (mode === "executable" && timestamp === null) {
      throw new Error(`messages[${index}].timestamp is required for executable handoffs`);
    }
    const inReplyTo = item.inReplyTo === undefined
      ? undefined
      : text(item.inReplyTo, `messages[${index}].inReplyTo`);
    if (inReplyTo !== undefined && !ids.has(inReplyTo)) {
      throw new Error(`${id} replies to missing or later message: ${inReplyTo}`);
    }
    ids.add(id);
    return {
      id,
      kind,
      author: text(item.author, `messages[${index}].author`),
      audience: strings(item.audience, `messages[${index}].audience`),
      status,
      timestamp,
      summary: text(item.summary, `messages[${index}].summary`),
      sourcePaths: sourcePaths(item.sourcePaths, `messages[${index}].sourcePaths`),
      ...(inReplyTo === undefined ? {} : { inReplyTo }),
    };
  });

  const watchlist = entries(root.watchlist, "watchlist").map((value, index) => {
    const item = object(value, `watchlist[${index}]`);
    return {
      condition: text(item.condition, `watchlist[${index}].condition`),
      status: text(item.status, `watchlist[${index}].status`),
      sourcePaths: sourcePaths(item.sourcePaths, `watchlist[${index}].sourcePaths`),
    };
  });

  if (!Array.isArray(root.unknowns)) throw new Error("unknowns must be an array");
  const unknowns = root.unknowns.map((value, index) => {
    const item = object(value, `unknowns[${index}]`);
    return {
      field: text(item.field, `unknowns[${index}].field`),
      reason: text(item.reason, `unknowns[${index}].reason`),
      sourcePaths: sourcePaths(item.sourcePaths, `unknowns[${index}].sourcePaths`),
    };
  });

  if (mode === "executable" && unknowns.length > 0) {
    throw new Error("executable handoffs cannot contain unresolved unknowns");
  }

  const evidence = object(root.portEvidence, "portEvidence");
  const approvedAt = text(evidence.approvedAt, "portEvidence.approvedAt");
  if (Number.isNaN(Date.parse(approvedAt))) {
    throw new Error("portEvidence.approvedAt must be an ISO timestamp");
  }
  const allowlist = sourcePaths(evidence.allowlist, "portEvidence.allowlist");
  const changedPaths = sourcePaths(evidence.changedPaths, "portEvidence.changedPaths");
  if (new Set(allowlist).size !== allowlist.length) {
    throw new Error("portEvidence.allowlist cannot contain duplicates");
  }
  if (new Set(changedPaths).size !== changedPaths.length) {
    throw new Error("portEvidence.changedPaths cannot contain duplicates");
  }
  const allowed = new Set(allowlist);
  const changed = new Set(changedPaths);
  const outside = changedPaths.filter((path) => !allowed.has(path));
  const missing = allowlist.filter((path) => !changed.has(path));
  if (outside.length > 0 || missing.length > 0) {
    throw new Error(
      `port containment mismatch (outside: ${outside.join(", ") || "none"}; missing: ${missing.join(", ") || "none"})`,
    );
  }
  const targetBranchChanged = evidence.targetBranchChanged;
  if (typeof targetBranchChanged !== "boolean") {
    throw new Error("portEvidence.targetBranchChanged must be a boolean");
  }
  if (mode === "integration-handoff" && targetBranchChanged) {
    throw new Error("an integration handoff must still have an unchanged target branch");
  }
  const portEvidence: Handoff["portEvidence"] = {
    artifact: text(evidence.artifact, "portEvidence.artifact"),
    artifactRevision: sha256(evidence.artifactRevision, "portEvidence.artifactRevision"),
    approvalWords: text(evidence.approvalWords, "portEvidence.approvalWords"),
    approvedAt,
    baselineCommit: fullCommit(evidence.baselineCommit, "portEvidence.baselineCommit"),
    candidateCommit: fullCommit(evidence.candidateCommit, "portEvidence.candidateCommit"),
    targetBranch: text(evidence.targetBranch, "portEvidence.targetBranch"),
    allowlist,
    changedPaths,
    verification: strings(evidence.verification, "portEvidence.verification"),
    outcome: text(evidence.outcome, "portEvidence.outcome"),
    targetBranchChanged,
    sourcePaths: sourcePaths(evidence.sourcePaths, "portEvidence.sourcePaths"),
  };

  const response = object(root.responseContract, "responseContract");
  const responseContract = {
    blocked: text(response.blocked, "responseContract.blocked"),
    completed: text(response.completed, "responseContract.completed"),
  };

  let executionContract: Handoff["executionContract"];
  if (mode === "executable") {
    const contract = object(root.executionContract, "executionContract");
    const approvedAt = text(contract.approvedAt, "executionContract.approvedAt");
    const authorizedAt = text(contract.authorizedAt, "executionContract.authorizedAt");
    if (Number.isNaN(Date.parse(approvedAt)) || Number.isNaN(Date.parse(authorizedAt))) {
      throw new Error("execution approval and authorization times must be ISO timestamps");
    }
    const checkpoint = text(contract.checkpoint, "executionContract.checkpoint");
    if (!/^[0-9a-f]{40}$/.test(checkpoint)) {
      throw new Error("executionContract.checkpoint must be a full Git commit ID");
    }
    const branch = text(contract.branch, "executionContract.branch");
    if (!branch.startsWith("bling/")) {
      throw new Error("executionContract.branch must start with bling/");
    }
    const artifactPath = text(contract.artifactPath, "executionContract.artifactPath");
    const targetRepository = text(contract.targetRepository, "executionContract.targetRepository");
    const worktree = text(contract.worktree, "executionContract.worktree");
    if (![artifactPath, targetRepository, worktree].every(isAbsolute)) {
      throw new Error("artifact, target repository, and worktree paths must be absolute");
    }
    const worktreeRelation = relative(resolve(targetRepository), resolve(worktree));
    if (worktreeRelation === "" || (!worktreeRelation.startsWith("..") && !isAbsolute(worktreeRelation))) {
      throw new Error("execution worktree must be outside the target checkout");
    }
    executionContract = {
      artifactPath,
      artifactRevision: text(contract.artifactRevision, "executionContract.artifactRevision"),
      approvalWords: text(contract.approvalWords, "executionContract.approvalWords"),
      approvedAt,
      targetRepository,
      checkpoint,
      allowlist: sourcePaths(contract.allowlist, "executionContract.allowlist"),
      branch,
      worktree,
      placementBehavior: text(contract.placementBehavior, "executionContract.placementBehavior"),
      survivalRules: text(contract.survivalRules, "executionContract.survivalRules"),
      retirementRules: text(contract.retirementRules, "executionContract.retirementRules"),
      riskStatement: text(contract.riskStatement, "executionContract.riskStatement"),
      verificationCommands: stringList(contract.verificationCommands, "executionContract.verificationCommands"),
      browserStates: stringList(contract.browserStates, "executionContract.browserStates"),
      authorizationWords: text(contract.authorizationWords, "executionContract.authorizationWords"),
      authorizedAt,
    };
  }

  return {
    schemaVersion: 1,
    id: text(root.id, "id"),
    title: text(root.title, "title"),
    mode,
    currentState: text(root.currentState, "currentState"),
    messages,
    watchlist,
    unknowns,
    nextAction: text(root.nextAction, "nextAction"),
    portEvidence,
    responseContract,
    ...(executionContract === undefined ? {} : { executionContract }),
  };
}

async function verifySources(handoff: Handoff, repository: string): Promise<void> {
  const paths = new Set([
    ...handoff.messages.flatMap((message) => message.sourcePaths),
    ...handoff.watchlist.flatMap((item) => item.sourcePaths),
    ...handoff.unknowns.flatMap((item) => item.sourcePaths),
    ...handoff.portEvidence.sourcePaths,
  ]);
  for (const path of paths) {
    const absolute = resolve(repository, path);
    if (relative(repository, absolute).startsWith("..")) {
      throw new Error(`source escapes repository: ${path}`);
    }
    try {
      await access(absolute);
    } catch {
      throw new Error(`source does not exist: ${path}`);
    }
  }
}

export async function loadHandoff(
  inputPath: string,
  repository = process.cwd(),
): Promise<LoadedHandoff> {
  const filePath = resolve(repository, inputPath);
  const contents = await readFile(filePath, "utf8");
  let value: unknown;
  try {
    value = JSON.parse(contents);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`invalid JSON in ${inputPath}: ${message}`);
  }
  const handoff = parseHandoff(value);
  await verifySources(handoff, resolve(repository));
  return { handoff, filePath, repository: resolve(repository) };
}

export function renderHandoff({ handoff, filePath, repository }: LoadedHandoff): string {
  const lines = [
    `${handoff.id} — ${handoff.title}`,
    `Mode: ${handoff.mode}`,
    `State: ${handoff.currentState}`,
    `Record: ${relative(repository, filePath)}`,
    "",
    "Safety contract",
    `- Artifact revision: ${handoff.portEvidence.artifactRevision}`,
    `- Baseline: ${handoff.portEvidence.baselineCommit}`,
    `- Candidate: ${handoff.portEvidence.candidateCommit}`,
    `- Containment: ${handoff.portEvidence.changedPaths.length}/${handoff.portEvidence.allowlist.length} allowlisted paths changed`,
    `- Outcome: ${handoff.portEvidence.outcome}`,
    `- Target ${handoff.portEvidence.targetBranch} changed: ${handoff.portEvidence.targetBranchChanged ? "yes" : "no"}`,
    "",
    "Timeline",
  ];
  for (const message of handoff.messages) {
    lines.push(
      `- ${message.timestamp?.slice(0, 10) ?? "date unknown"} · ${message.author} · ${message.kind}/${message.status}`,
      `  ${message.summary}`,
    );
  }
  lines.push("", "Standing watchlist");
  for (const item of handoff.watchlist) {
    lines.push(`- [${item.status}] ${item.condition}`);
  }
  if (handoff.unknowns.length > 0) {
    lines.push("", "Preserved unknowns");
    for (const item of handoff.unknowns) {
      lines.push(`- ${item.field}: ${item.reason}`);
    }
  }
  lines.push("", `Next action: ${handoff.nextAction}`);
  lines.push(
    `Blocked response: ${handoff.responseContract.blocked}`,
    `Completed response: ${handoff.responseContract.completed}`,
  );
  return lines.join("\n");
}
