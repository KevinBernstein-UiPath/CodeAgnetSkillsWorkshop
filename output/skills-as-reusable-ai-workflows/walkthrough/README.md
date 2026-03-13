# Skills As Reusable AI Workflows Walkthrough

This folder is the long-form companion to the presentation deck:

- `../Skills as Reusable AI Workflows.pptx`

The deck is intentionally concise. These markdown files do the opposite job. They expand the mechanics, the operating model, the cross-tool mapping, the business use cases, and the governance model into a format that can be read without the slides.

This set was expanded on March 13, 2026 and grounded in current documentation from OpenAI/Codex, Cursor, Anthropic/Claude Code, Git, and GitHub, with a small amount of supplementary practitioner framing from Hannah Stulberg's writing on agent workflows.

## Why this folder exists

The deck is aimed at UiPath pricing and licensing super users. That audience does not need a generic "AI can help" story. It needs a practical explanation of a reusable operating model:

- what a skill is
- how it is stored
- how the model discovers it
- how it loads at runtime
- how it differs from a prompt, tool, connector, or memory file
- how to decide which business workflows are worth packaging
- how to govern skill assets once they matter operationally

These markdown files turn the presentation into a more durable internal handout.

## How to read the set

There are two sensible reading orders.

### Fast order

Use this if you want the core argument quickly:

1. `01-presentation-overview.md`
2. `02-skill-mechanics.md`
3. `03-business-skill-use-cases.md`
4. `05-governance-and-good-candidates.md`

### Full order

Use this if you want the full operating model:

1. `01-presentation-overview.md`
2. `02-skill-mechanics.md`
3. `03-business-skill-use-cases.md`
4. `04-example-skill-and-skill-creator.md`
5. `05-governance-and-good-candidates.md`
6. `06-git-and-revision-tracking.md`
7. `07-pilot-and-next-steps.md`

## What is in this folder

### `01-presentation-overview.md`

Explains the presentation's purpose, audience, message, and narrative arc.

This file answers questions like:

- Why was the deck structured this way?
- Why does it spend so much time on mechanics instead of only value?
- Why is the framing intentionally generic across Claude, Cursor, and Codex?

### `02-skill-mechanics.md`

This is the technical spine of the walkthrough.

It covers:

- why prompting alone does not scale
- what a skill is
- the role of `SKILL.md`
- progressive disclosure
- how runtime loading works
- where `AGENTS.md`, skills, MCP, and sub-agents each fit
- what the equivalent pattern looks like in Codex, Cursor, and Claude Code

If someone only reads one file in this folder, this should probably be the one.

### `03-business-skill-use-cases.md`

Translates the technical model into pricing and licensing workflows.

It explains why use cases such as deal support, competitive analysis, pricing change explanation, and churn-oriented pricing analysis are strong early skill candidates.

### `04-example-skill-and-skill-creator.md`

Documents the concrete example skill used in the deck and then zooms out to the meta-workflow of building skills with Codex using `$skill-creator`.

This file is where the presentation becomes most actionable.

### `05-governance-and-good-candidates.md`

Explains why a production skill is a governed internal product rather than just a saved prompt.

It covers:

- trigger testing
- functional testing
- performance comparison
- ownership
- approved source control
- escalation boundaries
- how to distinguish a good first skill from a bad one

### `06-git-and-revision-tracking.md`

Provides the revision-control layer that became important during deck development.

Because skills are file-based artifacts, Git and GitHub are the natural foundation for:

- review
- approval
- rollback
- version tagging
- auditability

### `07-pilot-and-next-steps.md`

Turns the presentation into a concrete 30-day pilot plan.

It explains:

- which three skills to build first
- who should own which parts
- what artifacts should exist by week
- what success should look like
- what to do after the pilot ends

## Current deck shape

The current PPTX has 16 slides. At a high level, it moves through four layers.

### 1. Framing

Slides 1-3 establish the core problem:

- prompting alone does not scale
- teams need repeatability, not just raw model capability
- the real unlock is a working environment with files, instructions, references, and tools

### 2. Mechanics

Slides 4-10 explain the architecture:

- what a skill is
- how it differs from prompts, tools, and connectors
- what files it contains
- what `SKILL.md` does
- how skills are loaded
- why progressive disclosure matters
- how the same pattern appears across Claude, Cursor, and Codex

### 3. Business application

Slides 11-14 translate the pattern into team workflows:

- what a business skill looks like
- candidate portfolio for pricing and licensing work
- one concrete example skill
- how `skill-creator` can accelerate new skill creation in Codex

### 4. Operating model

Slides 15-16 end on governance rather than hype:

- skills need tests, owners, and review cycles
- some workflows are good skill candidates and some are not

## Why the walkthrough is more detailed than the deck

Presentations and operational guides should not do the same job.

The deck is optimized for:

- pacing
- visual explanation
- room discussion
- business comprehension

These markdown files are optimized for:

- durable reference
- onboarding
- design discussion
- internal alignment
- follow-up implementation

That is why the writeups go deeper into:

- trigger behavior
- precedence and scoping
- context management
- repo structure
- testing strategy
- Git/GitHub workflow

## Research basis

The writeup is intentionally cross-tool, but it is not hand-wavy. It is based on current documentation from the vendors that define the behaviors being described.

### Primary sources used

- OpenAI Codex docs
  - [Customization](https://developers.openai.com/codex/concepts/customization/)
  - [Agent Skills](https://developers.openai.com/codex/skills/)
  - [Custom instructions with AGENTS.md](https://developers.openai.com/codex/guides/agents-md/)
  - [Multi-agents](https://developers.openai.com/codex/concepts/multi-agents/)
  - [Best practices](https://developers.openai.com/codex/learn/best-practices/)
- Cursor docs
  - [Rules](https://cursor.com/docs/rules)
  - [Skills](https://cursor.com/docs/skills)
  - [Subagents](https://cursor.com/docs/subagents)
- Anthropic / Claude Code docs
  - [Claude Code overview](https://docs.anthropic.com/en/docs/claude-code/overview)
  - [Create custom subagents](https://docs.anthropic.com/en/docs/claude-code/sub-agents)
  - [A complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)
- Git and GitHub docs
  - [Pro Git: Getting a Git Repository](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository)
  - [Pro Git: Recording Changes to the Repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
  - [Pro Git: Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
  - [About GitHub and Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)
  - [Hello World](https://docs.github.com/en/get-started/quickstart/hello-world)
  - [About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests?platform=linux)
  - [About pull request reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)

### Supplementary practitioner perspective

These are not used as the authoritative source for product behavior, but they are useful for framing how experienced operators think about environment, planning, autonomy, and context hygiene:

- [Claude Code for Everything, Finally](https://hannahstulberg.substack.com/p/claude-code-for-everything-finally)
- [Claude Code for Everything: How the AI coding machine really works](https://hannahstulberg.substack.com/p/claude-code-for-everything-how-the)

## Vendor-neutrality note

The deck and walkthrough deliberately avoid making the pattern sound exclusive to one product.

That does not mean the tools are identical.

They are not.

What is portable:

- reusable instruction packages
- scoped context
- linked references
- optional executable helpers
- structured outputs
- versioned operational artifacts

What is not portable:

- exact filenames
- exact precedence rules
- exact UI behavior
- exact directory locations
- exact configuration formats

The practical lesson for the audience is that the concept is stable even when the implementation details differ.

## Final note

This folder should be treated as the written operating model behind the deck, not as a separate competing artifact.

If the PPTX changes materially again, these files should be updated to match the presentation's current story. The presentation can stay concise. The markdown should remain the deeper reference layer.
