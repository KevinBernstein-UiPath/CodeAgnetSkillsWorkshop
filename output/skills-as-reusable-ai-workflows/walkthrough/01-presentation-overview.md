# Presentation Overview

## What this deck is trying to do

This presentation is not trying to prove that AI is useful in the abstract.

It is trying to explain a specific operating model:

> A skill is a reusable package of expert workflow, stored as files, loaded in layers, and applied when relevant.

That sentence is the center of the whole deck.

Everything else exists to unpack it for a business audience that needs practical clarity, not product marketing.

## Intended audience

The primary audience is UiPath pricing and licensing super users.

That audience matters because it sits in an unusual but important middle ground:

- close enough to the business to understand policy nuance
- close enough to operations to care about consistency
- often asked to interpret gray areas, exceptions, and edge cases
- frequently re-explaining the same logic to different stakeholders

This is exactly the kind of environment where reusable workflows matter.

The deck is therefore designed to answer a business operator's real questions:

- What is a skill, really?
- Is it just a saved prompt?
- What files would actually exist?
- How does the system know when to use it?
- How is this different from a tool, connector, or integration?
- What are the best first use cases for our team?
- How do we avoid turning this into a pile of unmanaged prompt fragments?

## Why the framing is vendor-neutral

The deck intentionally talks about a pattern rather than a single feature.

That is important for two reasons.

### 1. The audience should learn an operating model, not memorize a product label

If the audience leaves with only "Claude has skills" or "Codex has AGENTS.md" then the learning is shallow and brittle.

If the audience leaves with the idea that modern agent systems tend to combine:

- persistent instructions
- reusable workflow packages
- external tool access
- scoped context
- optional helper code

then the learning transfers.

### 2. The business value does not depend on one vendor

The practical goal is to package pricing expertise once and reuse it across different working surfaces:

- Claude-style skills
- Cursor rules or skills
- Codex `AGENTS.md`, skills, MCP, and sub-agents

The exact mechanics differ, but the organizational benefit is the same:

- less re-explaining
- more consistent outputs
- more transparent workflows
- better onboarding
- cleaner governance

## Core learning objectives

By the end of the presentation, the audience should understand six things.

### 1. What a skill is

Not as a slogan, but as a concrete reusable package of instructions, examples, references, and optional helpers.

### 2. What files a skill contains

The audience should be able to imagine a real folder on disk, not an invisible AI abstraction.

### 3. How a skill works at runtime

This is the most important teaching upgrade in the current deck.

The audience should leave with a mental model of:

- discovery
- triggering
- instruction loading
- reference access
- optional script execution
- final response generation

### 4. How skills differ from prompts, tools, and connectors

Without this distinction, teams tend to overload one mechanism and underuse the others.

### 5. Which pricing and licensing skills should be built first

The goal is not to brainstorm endlessly. It is to identify bounded, valuable, reviewable workflows.

### 6. How to govern skills as operational assets

If a skill influences customer-facing explanations, pricing recommendations, discount reasoning, or approval paths, it needs product-like discipline.

## The narrative arc

The deck moves through a deliberate sequence. Each section solves a different audience problem.

## Stage 1: Establish the problem correctly

The opening does not say "AI is powerful."

That would be too obvious and too weak.

Instead, it says:

- prompting alone does not scale
- expertise is fragmented across people and documents
- raw model intelligence does not automatically produce repeatable team output

This is the right opening because it shifts the problem from intelligence to operating design.

That distinction matters.

If the problem were only intelligence, then better models would solve it.

But in teams, the harder problem is usually this:

- the same scenario gets handled differently by different people
- policy interpretation is inconsistent
- examples live in old emails or slide decks
- review standards are implicit
- work quality depends on who asked the question and how well they prompted

The deck positions skills as an answer to that kind of failure.

## Stage 2: Make the mechanics visible

The middle section is intentionally technical.

That is not accidental.

Many AI presentations fail because they skip from "this matters" to "here are use cases" without teaching the mechanism in between.

This deck does the opposite. It spends serious time on:

- folder structure
- `SKILL.md`
- metadata vs instruction body
- runtime loading
- progressive disclosure

That section is the backbone of the talk because it makes the idea concrete enough to trust.

Once people can picture the files, the runtime behavior, and the loading pattern, the concept stops feeling magical.

It starts feeling governable.

## Stage 3: Show that the pattern travels across tools

This is where the vendor-neutral framing becomes useful rather than abstract.

The deck explicitly shows that the same family of ideas appears across systems:

- Anthropic documents skills, connectors/MCP, and sub-agents
- Cursor documents rules, skills, `AGENTS.md`, and subagents
- OpenAI documents `AGENTS.md`, skills, MCP, and multi-agent workflows in Codex

The audience does not need all details memorized.

What they need is the durable takeaway:

> The portable idea is not the filename. The portable idea is the reusable workflow package plus scoped context plus optional tools.

That is the right level of abstraction for a business/operations audience.

## Stage 4: Translate mechanics into business workflows

After the architecture section, the deck shifts into concrete team value.

This is where the presentation stops being a systems explanation and becomes an operational design discussion.

The use cases were deliberately rewritten away from generic licensing examples toward stronger, more varied workflows:

- deal support
- competitive analysis
- pricing change explanation
- churn-oriented pricing analysis
- exception comparison
- renewal-risk framing

That change matters because it gives the audience a richer sense of where the skill pattern can help:

- recommendation workflows
- explain-and-package workflows
- research-and-summarize workflows

These are not all the same thing, and the deck benefits from showing that range.

## Stage 5: End with governance, not hype

The final section treats a skill as a governed product.

That is the right ending because it protects the presentation from sounding like "prompt engineering with folders."

Instead, it makes a stronger claim:

- if a workflow matters
- if it is reused
- if it shapes recommendations or explanations
- if multiple people will depend on it

then it deserves:

- tests
- owners
- approved references
- review cadence
- version control
- escalation boundaries

That ending changes the organizational posture from experimentation to operational maturity.

## Why the technical spine matters so much

This deck is strongest in the middle.

That is unusual for presentations, but appropriate here.

The most valuable part of the content is not "skills are useful." Most people can already believe that.

The most valuable part is the explicit explanation of:

- what a skill is on disk
- how metadata differs from workflow instructions
- how progressive disclosure protects context
- how the same pattern maps across tools

Those four ideas make the rest of the presentation credible.

They also create a better bridge between technical operators and business owners.

Business users can understand:

- the artifact
- the lifecycle
- the source material
- the review boundary

Technical users can understand:

- the precedence model
- the loading sequence
- the context-management rationale
- the packaging strategy

That is why the deck can speak to both groups without collapsing into either pure technical detail or pure business abstraction.

## Why the use-case rewrite improved the deck

The earlier shape leaned too heavily on licensing in a narrow sense.

The later rewrite improved the portfolio by broadening the skill examples into workflows that are:

- easier to imagine
- easier to review
- more obviously reusable
- better differentiated from each other

For example:

- a `deal-support-brief` skill is a decision-support skill
- a `competitive-analysis-brief` skill is a research-and-summarize skill
- a `pricing-churn-risk-analyzer` skill is an analytic interpretation skill

Those are different enough that the audience can see skill packaging as a broader design pattern rather than a single-template assistant.

## Why Codex is explicitly included

The deck does not mention Codex as an afterthought.

It includes Codex explicitly because OpenAI's current documentation describes a comparable customization stack:

- `AGENTS.md` for persistent guidance
- skills for reusable workflows
- MCP for external systems
- multi-agents for delegating specialized tasks

That matters for the audience because Codex is not just "another AI coding tool" in this deck. It is one of the concrete reference implementations that proves the operating model travels.

The `skill-creator` slide and walkthrough reinforce that point further by showing how Codex can help build the very artifacts the deck is describing.

## A useful speaker takeaway

If this presentation is delivered live, one concise message should be repeated several times in different words:

> We are not trying to make better one-off prompts. We are trying to package expert workflows so they can be reused, reviewed, and improved over time.

That is the bridge between the business audience and the technical mechanics.

## What the audience should do after the presentation

The deck is successful if it changes behavior in three ways.

### 1. The audience starts naming candidate skills more precisely

Instead of asking for:

- a big licensing AI
- a pricing assistant for everything

they start asking for:

- a deal support brief builder
- a competitive analysis brief
- a pricing churn risk analyzer

That shift from broad aspiration to bounded workflow is a mark of real understanding.

### 2. The audience starts thinking in file-based packages

Instead of thinking "we need a better prompt," they start thinking:

- what should be in `SKILL.md`?
- what references belong in the package?
- what examples should we include?
- what deterministic checks need scripts?

### 3. The audience accepts that governance is part of the work

If the audience leaves believing that skill packaging requires:

- approved references
- tests
- version control
- review boundaries

then the presentation has done its job.

## Sources

Primary documentation referenced in shaping this overview:

- [OpenAI Codex customization](https://developers.openai.com/codex/concepts/customization/)
- [OpenAI Codex best practices](https://developers.openai.com/codex/learn/best-practices/)
- [OpenAI Codex skills](https://developers.openai.com/codex/skills/)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills](https://cursor.com/docs/skills)
- [Anthropic Claude Code overview](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Anthropic complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)

Supplementary practitioner framing:

- [Claude Code for Everything, Finally](https://hannahstulberg.substack.com/p/claude-code-for-everything-finally)
- [Claude Code for Everything: How the AI coding machine really works](https://hannahstulberg.substack.com/p/claude-code-for-everything-how-the)
