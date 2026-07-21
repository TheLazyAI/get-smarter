# Get Smarter submission draft

## Short description

Get Smarter gives a new AI coding agent the briefing before it touches an
established project. It preserves the owner's existing agent instructions,
finds only open repository messages addressed to the incoming agent, and makes
resolution visible to the next session—without requiring the owner to copy
context between agents.

## What was built

The TypeScript CLI installs preview-first pointers into conventional Codex,
Claude, and Gemini project instruction files. All three point to the same
repository-native Relay coordination records. A shared scanner validates those
records and filters them by audience and status. Resolution is preview-first,
confined to the coordination directory, and removes completed work from later
briefings. A doctor command reports malformed records rather than guessing.

The public Lantern fixture demonstrates the complete lifecycle without private
project data. The real origin evidence came from BouGPT and Medusa, including a
cold Antigravity/Gemini session that found Claude's briefing after the owner
said only “hello.” Get Smarter did not modify Medusa for this submission slice.

## Codex and GPT-5.6

Codex with GPT-5.6 inspected the existing BouGPT records read-only, reconciled
Claude's project-specific context with the product boundary, implemented the
scanner and CLI, and built the automated tests and privacy-safe fixture. The
agents exchanged asymmetric context through repository records—the exact
workflow the project demonstrates.

## Judge commands

Public repository: <https://github.com/TheLazyAI/get-smarter>

```text
npm run demo
npm run check
```

Node.js 24 or newer is required. There are no dependencies to install.

## Three-minute video — dramatic cut

Target runtime: 2:35–2:50. Keep cuts moving every two to five seconds. Use one
quiet music bed, large terminal text, and short on-screen phrases. Do not show
private chats or simulate evidence that was not preserved.

### 0:00–0:16 — Cold open

**Visual:** Black screen. One keyboard click. The word `hello` appears alone.

**Maryann:** “That was the entire introduction. One word. Hello.”

**Visual:** Fast cuts: `BRIEFING.md`, `AGENTS.md`, Claude's addressed message,
then the coordination message Gemini wrote back when its work was done.

**Maryann:** “Fresh Gemini. Cleared history. But it already knew the project,
the boundaries, and what Claude needed it to do.”

**Title card:** `GET SMARTER`

### 0:16–0:43 — Make the danger real

**Visual:** Months of decisions and active files move past quickly; terminal snippets and streaming agent outputs pile on top of each other across the screen as context drains, stopping hard on a full-screen card: **STOP.**

**Maryann:** “I had spent months building with Claude. The project was more
than code—it had decisions, active work, safety strategies, and all the lessons
I learned after agents moved me backward.”

“Then Build Week hits, and I think—let's see what Codex can do. From a distance.
I don't trust you yet. How do I even introduce Codex to Claude? If you've never heard
how agents talk about each other... go ask Grok. Grok did NOT disappoint.”

“I didn't need two hyperactive know-it-alls deciding they knew better than each other
and wreaking havoc in my codebase.”

**On screen:** `WILL THEY GET ALONG... OR DESTROY MY CODEBASE?`

### 0:43–1:06 — Reveal the idea

**Visual:** Show Lantern's status, decisions, and addressed coordination files
assembling into one small repository briefing.

**Maryann:** “Get Smarter prepares the introduction before the new agent
touches the code. No replaying months of chats. No making me decide what to
copy and paste. The project carries its own briefing.”

“Codex, Claude, and Gemini enter through different doors. They read the same
truth.”

### 1:06–1:42 — Live proof, no dead terminal time

**Visual:** Run `npm run demo`; punch in on each important line rather than
showing the whole terminal continuously.

**Maryann:** “Here is a fictional months-old project. Get Smarter finds exactly
one open item for Codex. Claude has different work. Resolved history stays
history.”

**Visual:** Emphasize `1 open item for Codex`, `Resolved`, then
`0 open items for Codex`.

“Resolve it once, and the next agent does not inherit a ghost task. Malformed
records are reported instead of guessed at.”

### 1:42–2:04 — Safety is part of the product

**Visual:** Run the installation preview. Highlight `No files changed`, then
show existing instructions preserved around the marked Get Smarter block.

**Maryann:** “It previews before it writes. It preserves the project's existing
instructions. Resolution is trapped inside the coordination directory. And
this demonstration never touches Medusa.”

**On screen:** `PREVIEW FIRST · BOUNDED · REVERSIBLE`

### 2:04–2:30 — The real proof and Codex story

**Visual:** Return to the real sanitized BouGPT/Medusa and Gemini evidence, then
cut to the passing test names.

**Maryann:** “The cold Gemini run proved the introduction could cross agent and
IDE boundaries without turning me into the courier. Then Codex with GPT-5.6
joined the Claude-built BouGPT project, read its durable context, and helped
turn the process itself into this tested TypeScript tool.”

“Get Smarter was built using the collaboration it is trying to make safe.”

### 2:30–2:48 — Land the promise

**Visual:** Ten passing tests collapse into the Get Smarter title and public
repository URL.

**Maryann:** “It does not make the model more intelligent. It makes an already
capable agent smarter about *your* project.”

**Final card:** `Your next agent shouldn't meet your project as a stranger.`

**Maryann:** “Get Smarter. Give it the briefing before it touches the code.”

### Editing notes

- Lead with Maryann's voice; this is her lived problem, not a generic tool demo.
- Let the cold open breathe for one second before the first sentence.
- Record commands separately, then edit out waiting and cursor movement.
- Use zooms or crops to make each proof line readable on a phone.
- Keep music below the narration and drop it briefly on `0 open items`.
- End around 2:48, leaving margin under the three-minute limit.

## Remaining submission actions

- Record and publish a public YouTube video under three minutes with audio.
- Add the final public repository and video links to Devpost.
- Submit the required Codex `/feedback` session ID.

Publication check completed: a fresh clone of the public repository at commit
`e0e4a25` passed `npm run check` and `npm run demo` with no installation step.
