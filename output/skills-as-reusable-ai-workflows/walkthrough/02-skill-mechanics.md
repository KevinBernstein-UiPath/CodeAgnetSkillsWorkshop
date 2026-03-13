# Skill Mechanics

This file is the technical core of the walkthrough.

If the deck's main job is to persuade a business audience that skills are a real operating model, this file's job is to show exactly why that claim is defensible.

It explains:

- why prompting alone breaks down
- what a skill actually is
- what lives on disk
- what gets loaded when
- how skills relate to `AGENTS.md`, rules, connectors, MCP, and sub-agents
- what stays portable across Claude, Cursor, and Codex

## Why prompting alone does not scale

The deck starts from a problem that many teams recognize but rarely name precisely.

Prompting fails to scale for at least three reasons.

### 1. Good prompts are hard to reproduce consistently

One person develops a useful prompt in one conversation. Another person asks a similar question three days later and gets a meaningfully different answer because:

- they phrased the request differently
- they omitted a key assumption
- they did not know which reference doc mattered
- they did not ask for the same output format

The result is not only variable answer quality. It is variable workflow quality.

### 2. Expert workflows are scattered

In many teams, the real procedure is spread across:

- senior people
- slide decks
- internal docs
- old email threads
- shared drives
- spreadsheets
- tribal shorthand

The workflow exists, but it is not packaged cleanly.

### 3. Strong models still need structure

A capable model can reason well and still produce inconsistent team output if it lacks:

- durable instructions
- stable examples
- approved references
- boundaries around when and how to use them

This is why "better prompting" is not a complete answer.

It might improve one interaction. It does not solve repeatability.

## The better mental model: AI needs a working environment, not just a chat box

This is one of the most important framing ideas in the deck.

The real unlock is not simply more clever language in the prompt. The unlock is an environment in which the agent can work with:

- visible files
- scoped instructions
- reusable workflow packages
- optional scripts
- access to tools and external systems
- durable artifacts that persist across sessions

OpenAI's Codex documentation makes this explicit by describing customization as a stack of complementary layers:

- `AGENTS.md` for persistent project guidance
- skills for reusable workflows and domain expertise
- MCP for external systems and tools
- multi-agents for specialized delegated work

Anthropic and Cursor document a similar pattern through their own primitives:

- instruction files
- skills or rules
- tool access or MCP
- sub-agents

This is the deeper reason the presentation stays vendor-neutral. The architecture pattern is converging even when the filenames differ.

## What a skill is

A skill is a reusable package of operational knowledge for an AI system.

That definition is intentionally plain.

The important point is that a skill is not just a prompt fragment. It is a packaged workflow.

In practice, a skill often packages:

- discovery metadata
- workflow instructions
- examples
- reference material
- optional scripts or helper code
- output expectations
- tool or dependency hints

The model is not only being told what to say.

It is being told:

- what the workflow is for
- when to use it
- what resources matter
- what steps to follow
- what output structure is expected
- what not to do

That is why skills sit somewhere between prompting and productization.

## What a skill is not

This distinction matters because teams often overload one mechanism and underuse another.

## A skill is not the same thing as a prompt

A prompt is temporary, local to the current exchange, and usually oriented around a single request.

A skill is reusable and designed to survive beyond one conversation.

## A skill is not the same thing as a script

A script is deterministic execution logic.

A skill may include scripts, but the skill itself is the workflow package around the scripts.

## A skill is not the same thing as a connector or MCP server

MCP or another connector gives the agent access to something external:

- a docs server
- GitHub
- Jira
- Figma
- internal data services

The skill defines the method. The connector provides the reach.

Anthropic's skill guide uses a kitchen analogy that is useful here:

- connectors or MCP provide the kitchen and equipment
- skills provide the recipe

That same distinction maps well to Codex: skills define reusable workflows; MCP connects those workflows to external systems.

## Skills vs prompts vs tools vs connectors

The deck simplifies the comparison into four rows because this is one of the places where confusion is most common.

## Prompt

Best for:

- one-off instructions
- narrow tasks
- temporary clarifications
- session-specific preferences

Weakness:

- not reusable by default
- not easily governed
- fragile across phrasing changes

## Skill

Best for:

- repeatable workflows
- domain-specific expertise
- tasks that benefit from examples and references
- outputs that should be consistent across users

Weakness:

- requires thought to scope correctly
- needs testing and maintenance

## Tool or script

Best for:

- deterministic validation
- transformation
- formatting
- retrieval
- calculations

Weakness:

- does not explain the larger workflow by itself

## Connector / MCP / external integration

Best for:

- live data
- external systems
- actions outside the repo or local workspace

Weakness:

- access alone does not encode best practice

That is why good systems usually combine these primitives rather than picking one.

## What files a skill contains

Across vendors, the idea of a skill as a directory is now well-established.

In Codex, the official docs describe a skill as a directory with a required `SKILL.md` file plus optional folders such as `scripts/`, `references/`, `assets/`, and optional `agents/openai.yaml`.

Anthropic's guide describes the same basic shape for Claude skills.

Cursor's skills doc presents a compatible folder-based standard and explicitly supports skill directories from multiple ecosystems, including Codex- and Claude-style locations.

The canonical conceptual layout used in the deck is:

```text
pricing-licensing-skill/
├── SKILL.md
├── references/
│   ├── pricing-policy.md
│   ├── approval-matrix.md
│   └── sku-glossary.md
├── examples/
│   ├── standard-deal.md
│   └── renewal-scenario.md
├── scripts/
│   ├── validate_inputs.py
│   └── format_output.py
└── assets/
    └── response-template.md
```

Each part has a distinct role.

## `SKILL.md`

This is the entry point and the most important file.

It carries two different responsibilities:

- discovery metadata
- workflow instructions

Those should be thought of as separate layers even though they live in one file.

## `references/`

This is where detailed domain knowledge belongs when it would otherwise make `SKILL.md` too large or too noisy.

Typical contents:

- policy docs
- glossaries
- product definitions
- approval thresholds
- schemas
- detailed process notes

These files are especially useful when the skill needs rich knowledge but not all of it on every invocation.

## `examples/`

Examples are a bridge between theory and behavior.

They help with:

- trigger clarity
- showing what a good request looks like
- showing what a good answer looks like
- demonstrating edge cases

Examples are often more efficient than long explanatory prose because they show pattern and output together.

## `scripts/`

Scripts are the right choice when a step needs determinism.

Examples:

- validate required inputs
- normalize a table
- format a brief
- run a repeatable calculation
- transform source data

The local `skill-creator` guidance is useful here: prefer instructions by default, but include scripts when the same code keeps getting rewritten or when reliability matters enough that natural-language instructions are too weak.

## `assets/`

Assets are files used in output rather than files meant to be loaded into model context.

Examples:

- templates
- icons
- images
- boilerplate folders
- sample deliverable shells

This is a useful distinction because not every file in a skill exists to be read as text.

## `agents/openai.yaml` and similar metadata

Codex supports optional UI/dependency metadata in `agents/openai.yaml`.

This can be used for:

- user-facing display metadata
- invocation policy
- dependency declarations, including MCP tooling

This is not the main conceptual point for the business audience, but it matters for operational implementation in Codex because it turns a simple folder into a better-integrated skill package.

## Why `SKILL.md` is the most important file

Every skill has supporting material, but `SKILL.md` is the center of gravity.

The easiest way to understand it is to split it into two layers.

## Layer 1: metadata

Metadata is the discovery layer.

In both OpenAI's and Anthropic's guidance, the crucial fields are the skill's `name` and `description`.

The description matters disproportionately because it drives triggering behavior.

A good description should explain:

- what the skill does
- when it should be used
- what kinds of requests should trigger it
- where its boundaries are

Poor descriptions usually fail in one of two directions:

### Undertriggering

The skill does not load when it should because the description is too vague or too narrow.

### Overtriggering

The skill loads on loosely related tasks because the description is too broad.

Anthropic's skill guide explicitly discusses both failure modes and recommends iterating the description when you observe them in practice.

## Layer 2: instructions

The body of `SKILL.md` is the workflow layer.

This is where the skill tells the agent:

- what steps to follow
- what resources to consult
- how to structure outputs
- what assumptions to surface
- what guardrails to honor

The most useful practical rule is the same one used in the deck:

> Keep `SKILL.md` lean, and link deeper references instead of stuffing everything into the body.

This rule now shows up across ecosystems:

- OpenAI recommends focused skills and progressive disclosure
- Anthropic recommends a small working file with details pushed to references
- Cursor recommends keeping rules under roughly 500 lines, splitting large ones, and referencing files instead of copying them

Different products, same design pressure.

## A good `SKILL.md` structure

A simple pattern that works well is:

```md
---
name: licensing-recommendation
description: Recommend licensing structures for pricing scenarios. Use when the user asks for packaging, SKU, approval, discount, renewal, or pricing guidance.
---

# Licensing Recommendation

## Workflow
1. Summarize the scenario.
2. Identify the relevant pricing rules.
3. Check approval thresholds.
4. Propose options and tradeoffs.
5. State assumptions, risks, and escalation points.

## References
- For approval rules, read `references/approval-thresholds.md`.
- For SKU terms, read `references/sku-glossary.md`.

## Output
- Recommendation
- Assumptions
- Risks
- Required approvals
- Customer-facing explanation
```

This is not the only valid structure, but it demonstrates the main principle:

- concise core workflow
- clear resource pointers
- explicit output contract

## Progressive disclosure

Progressive disclosure is the key mechanism that makes skill systems practical.

Without it, reusable workflows would bloat context so badly that the cure would become part of the disease.

OpenAI's Codex docs, Anthropic's skill guide, and Cursor's guidance all point toward the same context-management principle:

- expose lightweight routing information first
- load the full instructions only when relevant
- load heavy supporting material only when needed

The deck simplifies this into three levels.

## Level 1: metadata

Always available.

This layer is intentionally lightweight. Its job is only to help the system decide whether the skill is relevant.

In practice this usually includes:

- name
- description
- file path
- optional small metadata fields

## Level 2: `SKILL.md` body

Loaded when the skill is selected.

This is the skill's working playbook.

It should usually be short enough to be practical in live context.

Anthropic's guide explicitly recommends keeping `SKILL.md` under control and pushing detail outward into linked references. The local `skill-creator` skill similarly recommends keeping the body under roughly 500 lines and treating the context window as a public good.

## Level 3: references, scripts, assets, and optional tooling

Loaded or executed only if the workflow requires them.

This is the part that allows a team to package a lot of expertise without dragging all of it into every conversation.

That matters more than it first appears.

It is the difference between:

- a reusable library of operational knowledge

and:

- a giant always-on prompt blob

## Why progressive disclosure matters operationally

Progressive disclosure does three important things.

### 1. It protects context quality

Long noisy context degrades performance over time.

OpenAI's multi-agent guidance names this problem directly as:

- context pollution
- context rot

The same practical lesson appears in practitioner discussions as well: if you mix decision-making, noisy logs, exploratory dead ends, and every detailed instruction into one thread, output quality becomes less reliable.

### 2. It encourages cleaner skill design

When authors know the system will not load everything automatically, they are pushed toward:

- tighter descriptions
- leaner instructions
- clearer references
- explicit routing to deeper material

### 3. It makes larger skill libraries feasible

If metadata is lightweight, a user can have many skills available without fully paying the context cost of all of them on every task.

Anthropic's January 2026 guide even notes that if too many skills are enabled at once, or if content is too large, performance can slow or degrade. The answer is not to avoid skills. The answer is better scoping and loading discipline.

## How a skill works at runtime

The deck's six-step runtime sequence is intentionally simple, but it maps cleanly to what current systems document.

## Step 1: discovery

The system becomes aware of available skills through lightweight metadata.

In Codex, skills can be discovered from several locations:

- repo scope
- user scope
- admin scope
- system/bundled scope

The current docs describe repository skills being discovered from `.agents/skills` as Codex walks from the current working directory up to the repository root. That matters because it means scope can be local rather than global.

Cursor similarly documents project, user, and team-level mechanisms, while also supporting compatible skills directories.

Anthropic's guide treats skills as portable packages that can be distributed and loaded across Claude surfaces.

## Step 2: triggering

The system decides whether the current task matches the skill.

This can happen in at least two ways:

- explicit invocation by the user
- implicit invocation based on the description

Current Codex docs explicitly document both explicit and implicit activation for skills.

This is why the description matters so much. A vague description is not a minor documentation flaw. It is a runtime flaw.

## Step 3: instruction loading

Once selected, the system loads the body of `SKILL.md`.

This is when the agent sees:

- the workflow steps
- resource pointers
- output contract
- guardrails

This is the moment where the skill stops being a discoverable option and becomes an active working guide.

## Step 4: resource access

If the task requires more detail, the agent reads referenced files or examples.

Examples:

- approval thresholds
- product definitions
- schema docs
- battlecards
- examples of strong output

This is where the design quality of the skill starts to matter. If references are messy, duplicated, or too indirect, the skill becomes harder to use reliably.

## Step 5: script execution or tool use

If the workflow calls for deterministic helpers, those scripts can run.

If the workflow needs external systems, MCP or another tool layer may be used.

This is the main place where the deck's distinction between skills and tools becomes important:

- the skill defines the method
- the script or MCP tool performs a concrete step

## Step 6: response generation

The model then produces the answer using:

- the user request
- the loaded workflow
- any selected references
- any relevant tool outputs

Ideally the result is not just more informed than a one-off answer. It is more consistent, more reviewable, and closer to team practice.

## Where `AGENTS.md` fits

One of the most important concepts in Codex is that `AGENTS.md` and skills are complementary, not competing.

OpenAI's customization docs are explicit about this.

The clean distinction is:

- `AGENTS.md` is for durable repo or directory guidance
- skills are for reusable workflows

Examples of what belongs in `AGENTS.md`:

- build and test commands
- review expectations
- repo conventions
- directory-specific rules
- communication preferences

Examples of what belongs in a skill:

- release-note generation workflow
- log triage workflow
- PR review checklist workflow
- pricing analysis workflow
- deal brief packaging workflow

`AGENTS.md` is the standing environment contract.

A skill is the reusable procedure.

## Codex `AGENTS.md` precedence and scope

The current OpenAI guide on `AGENTS.md` is especially useful because it makes precedence concrete.

Codex builds an instruction chain from:

1. a global file in the user's Codex home
2. repo-level files from the root down to the current directory
3. closer files overriding broader files because they are concatenated later

This means guidance can get more specific as the working directory gets more specific.

That detail matters because it shows that instruction systems are not one giant monolith. They are layered.

Cursor documents a similar nested story with project rules and `AGENTS.md` support in root and subdirectories.

Anthropic uses `CLAUDE.md` rather than `AGENTS.md`, but the same high-level idea holds: persistent instruction files shape behavior before specific tasks begin.

## Where MCP fits

MCP is not a replacement for skills.

It is the standard bridge to external context and actions.

OpenAI's customization docs describe MCP as the standard way to connect Codex to external tools and context providers.

Anthropic makes a parallel point for Claude Code: MCP connects the agent to tools and systems outside the local workspace.

This matters for business workflows because many useful skills eventually want external context such as:

- CRM account information
- pricing data
- churn metrics
- issue trackers
- document repositories

Without that data, the skill may still be useful as a document-based workflow.

With that data, it can become richer and more current.

But the distinction still matters:

- MCP grants access
- the skill defines what to do with that access

## Where multi-agent or sub-agent workflows fit

This is the other layer that becomes important once tasks grow.

OpenAI's Codex docs explain that even with large context windows, long sessions can degrade when noisy intermediate output floods the main thread. They explicitly describe:

- context pollution
- context rot

The recommended answer is to use sub-agents or parallel agents for bounded work such as:

- codebase exploration
- tests
- log analysis
- research

and return summaries rather than raw noise to the main thread.

Cursor's subagents docs make a similar case:

- context isolation
- parallel execution
- specialized expertise
- preserving main agent focus

Anthropic's subagent docs also emphasize separate context windows, constrained tools, and focused responsibility.

The practical takeaway for skill design is important:

If a workflow is simple and repeatable, a skill is often the right abstraction.

If a workflow is noisy or parallelizable, sub-agents may be part of the answer.

Often the best pattern is to combine them:

- a skill defines the main method
- a sub-agent handles a noisy or bounded subtask

## Same pattern, different implementation

This is the point in the deck where the audience is meant to stop thinking in vendor-specific terms.

## Claude Code

What Anthropic documents:

- skill packages with `SKILL.md` and optional linked resources
- persistent instruction files such as `CLAUDE.md`
- MCP access to tools and external systems
- sub-agents for context preservation and specialization

The Anthropic skill guide is especially explicit about:

- progressive disclosure
- portability of skills across Claude surfaces
- testing trigger behavior and functional correctness

## Cursor

What Cursor documents:

- rules as persistent reusable prompt-level context
- project rules in `.cursor/rules`
- `AGENTS.md` as a simpler markdown alternative
- skills as portable, version-controlled packages
- subagents for context isolation and specialized work

Cursor's rules guidance is especially clear on keeping rules short, focused, and reference-oriented rather than copying giant documents inline.

## Codex

What OpenAI documents:

- `AGENTS.md` for persistent instructions
- skills for reusable workflows and domain expertise
- MCP for external systems
- multi-agents for specialized delegated work

Codex is especially explicit about the customization stack as a layered system rather than a single mechanism.

## What is actually portable across these systems

The portable pattern is:

- small routing metadata
- reusable instructions
- optional linked references
- optional scripts or helper steps
- external tools where needed
- consistent output expectations

The non-portable details are:

- exact directory locations
- exact filenames
- exact precedence rules
- exact metadata schema
- exact UI or policy settings

That is why the deck emphasizes the operating model, not the label.

## Design principles for good skills

Across the sources, a fairly consistent design philosophy emerges.

## Principle 1: keep each skill focused on one job

OpenAI recommends focused skills.
Cursor recommends focused rules.
Anthropic warns against oversized skill content and vague triggering.

This convergence is not accidental.

Broad catch-all skills create:

- bad triggering
- noisy instructions
- harder testing
- weaker review boundaries

## Principle 2: keep the hot path short

The instructions most likely to load should be:

- concise
- actionable
- ordered
- explicit about outputs

Detailed material should move into references.

## Principle 3: include examples and references when they materially improve reliability

If examples reduce ambiguity, include them.

If detailed domain material would bloat the main instructions, move it into references.

If a step must be deterministic, script it.

## Principle 4: do not waste context on things the model already knows

The local `skill-creator` guidance makes this point well: assume the model is already smart, and only add information it does not already have.

That is a strong rule for business skills too.

You rarely need to explain generic writing advice or generic coding advice inside a skill. You do need to explain your team's specific workflow, terms, thresholds, and review boundaries.

## Principle 5: design for review

A good skill should make it easy for a human to answer:

- Did it trigger appropriately?
- Did it consult the right sources?
- Did it follow the intended workflow?
- Is the output easy to inspect?

If review is hard, the skill is probably too broad or too vague.

## Context hygiene and session management

This topic was added more explicitly in later deck iterations because it matters in practice.

The general rule is simple:

> Protect the main thread from noise.

That means:

- keep instruction files short
- keep descriptions specific
- push detailed material into references
- split unrelated work into separate sessions
- use sub-agents for noisy exploration
- summarize results back to the main thread

OpenAI's current best-practices and multi-agent docs support this directly.

Cursor's subagent guidance supports it directly.

Anthropic's subagent guidance supports it directly.

This is one of the places where the Hannah Stulberg framing also reinforces the official guidance: the agent works better when it is operating in a real workspace with bounded tasks and preserved context discipline, not in one ever-growing undifferentiated conversation.

## Why this matters for business teams, not just coding teams

The deck is aimed at pricing and licensing super users, so the mechanics have to translate beyond software engineering.

The core translation is:

- a repo can hold policy files, examples, and templates just as easily as code
- `SKILL.md` can encode commercial workflow just as easily as engineering workflow
- scripts can validate inputs or format outputs just as easily for business artifacts
- Git can version policy-backed skills just as easily as source code

Once that shift is understood, the audience can see that the architecture is not "for developers only." It is for any repeated knowledge workflow that can be packaged clearly.

## Practical summary

If the audience remembers only a handful of points from the mechanics section, they should be these:

1. A skill is a reusable workflow package, not just a saved prompt.
2. `SKILL.md` contains both discovery metadata and workflow instructions.
3. Good systems use progressive disclosure so they do not load everything up front.
4. `AGENTS.md` shapes durable environment behavior; skills package repeatable jobs.
5. MCP provides access to external systems; it does not replace workflow design.
6. Sub-agents help preserve context by moving noisy work off the main thread.
7. The pattern is portable across Claude, Cursor, and Codex even though the implementation details differ.

## Sources

Primary sources used heavily in this chapter:

- [OpenAI Codex customization](https://developers.openai.com/codex/concepts/customization/)
- [OpenAI Codex skills](https://developers.openai.com/codex/skills/)
- [OpenAI Codex AGENTS.md guide](https://developers.openai.com/codex/guides/agents-md/)
- [OpenAI Codex multi-agents](https://developers.openai.com/codex/concepts/multi-agents/)
- [OpenAI Codex best practices](https://developers.openai.com/codex/learn/best-practices/)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills](https://cursor.com/docs/skills)
- [Cursor Subagents](https://cursor.com/docs/subagents)
- [Anthropic Claude Code overview](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Anthropic custom subagents](https://docs.anthropic.com/en/docs/claude-code/sub-agents)
- [Anthropic complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)

Supplementary practitioner framing:

- [Claude Code for Everything, Finally](https://hannahstulberg.substack.com/p/claude-code-for-everything-finally)
- [Claude Code for Everything: How the AI coding machine really works](https://hannahstulberg.substack.com/p/claude-code-for-everything-how-the)
