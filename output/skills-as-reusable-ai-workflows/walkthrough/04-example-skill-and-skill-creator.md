# Example Skill And Skill-Creator

This file covers the most build-oriented part of the walkthrough:

- the concrete `deal-support-brief` example skill
- the Codex `$skill-creator` workflow used to scaffold and refine new skills

This is the point where the deck stops talking about the pattern in the abstract and starts showing how a team would actually build something.

## Why the example skill is a deal-support workflow

The deck uses a deal-support skill because it scores well on all the criteria of a strong example:

- familiar to the audience
- rich enough to feel real
- structured enough to be teachable
- bounded enough to remain governable

It also naturally pulls together several types of material:

- pricing policy
- commercial rules
- account context
- competitive context
- required approvals
- recommended messaging

That makes it an ideal "show me the full package" example.

## Example skill: `deal-support-brief`

The conceptual skill folder is:

```text
deal-support-brief/
├── SKILL.md
├── references/
│   ├── account-context.md
│   ├── sku-rules.md
│   ├── approval-thresholds.md
│   └── competitor-notes.md
├── examples/
│   ├── strategic-renewal.md
│   └── net-new-expansion.md
└── assets/
    └── brief-template.md
```

This is intentionally simple. It is not meant to show maximum complexity. It is meant to show a realistic, durable minimum.

## Why each file exists

## `SKILL.md`

This is the workflow entry point.

It should:

- define the skill name
- define the trigger scope
- describe the method
- point to the right references
- define the output structure

## `references/account-context.md`

This might contain:

- key account facts
- product footprint
- renewal timing
- deployment posture
- internal strategic notes

Not every invocation will need all of this, which is exactly why it belongs in `references/` instead of the hot path of `SKILL.md`.

## `references/sku-rules.md`

This is where SKU combinations, packaging rules, and standard commercial constraints live.

This file is especially valuable because it turns implicit commercial memory into an inspectable artifact.

## `references/approval-thresholds.md`

This should document discount or deal conditions that trigger escalation.

Without a source like this, the skill cannot reliably distinguish between:

- standard path
- review-needed path
- escalation-required path

## `references/competitor-notes.md`

This keeps the brief grounded in field reality.

If a competitor is active in the opportunity, the recommended path may need to reflect:

- pricing pressure
- packaging comparison
- messaging caution
- known objection patterns

## `examples/`

The example scenarios are not filler.

They help with:

- validating trigger fit
- showing what "normal" looks like
- pressure-testing the workflow on different deal types

For example:

- a strategic renewal example may emphasize retention risk and approvals
- a net-new expansion example may emphasize packaging choice and competitive pressure

## `assets/brief-template.md`

This gives the output a stable shape.

A template helps the skill produce briefs that are easy to compare across users and over time.

That consistency matters operationally.

## What `SKILL.md` for this example should probably contain

A realistic version would likely include:

```md
---
name: deal-support-brief
description: Build internal deal-support briefs for pricing, packaging, approval, and competitive-context questions. Use when the user asks for deal guidance, packaging options, approval-path reasoning, or a structured commercial summary of an opportunity.
---

# Deal Support Brief

## Workflow
1. Summarize the account and opportunity context.
2. Identify the decision that needs to be made.
3. Read the relevant commercial and approval references.
4. Compare the request to standard patterns and risks.
5. Produce a brief with recommendation, risks, approvals, and a seller-ready talk track.

## References
- Read `references/sku-rules.md` for packaging rules.
- Read `references/approval-thresholds.md` for escalation guidance.
- Read `references/competitor-notes.md` if competitive pressure is mentioned.

## Output
- Recommendation
- Decision context
- Risks
- Required approvals
- Seller-ready talk track
```

This is a compact pattern, but it is enough to teach the important design principles:

- the description does trigger work
- the body does workflow work
- references are explicitly named
- outputs are defined rather than improvised

## Runtime behavior of the example skill

The deck's summary of the runtime is intentionally short. Here it is in expanded form.

## Trigger scope

The example skill should activate for requests about:

- active deals
- packaging choices
- pricing choices
- approval paths
- internal opportunity briefs

It should probably not activate for:

- broad company strategy questions
- unrelated product support questions
- generic pricing theory discussions

That boundary matters because trigger discipline is part of skill quality.

## Sequence once triggered

1. Load the brief-building workflow from `SKILL.md`.
2. Read only the account and policy references relevant to the scenario.
3. Pull in competitor notes only if competition is actually part of the case.
4. Check for any approval or exception thresholds.
5. Produce a structured brief in a predictable format.

This is exactly the kind of progressive-disclosure behavior the deck is trying to teach.

## What makes the output good

The example output includes:

- recommendation
- decision context
- risks
- required approvals
- seller-ready talk track

That is a strong output contract because it balances:

- internal decision support
- escalation clarity
- practical communication support

It also makes review easier. A reviewer can inspect whether the result:

- applied the right rules
- stated the assumptions
- separated risk from recommendation
- avoided skipping approval needs

## How to test the example skill

Even though the slide only gestures at testing, a real implementation should test the example skill in at least four ways.

## 1. Trigger tests

Test prompts that should trigger:

- "Prepare a deal support brief for this renewal."
- "What packaging motion fits this opportunity?"
- "What approvals might we need for this structure?"

Test prompts that should not trigger:

- "Explain our pricing philosophy in general."
- "Summarize this unrelated product strategy memo."

## 2. Workflow tests

Verify that the skill:

- reads the right reference files
- does not skip the approval step
- produces the expected sections
- surfaces assumptions when data is incomplete

## 3. Quality tests

Review multiple outputs and ask:

- Is the recommendation coherent?
- Is the talk track usable?
- Are the risks explicit enough?
- Are unsupported claims avoided?

## 4. Comparison tests

Compare the skill output to:

- a prompt-only baseline
- a human-produced brief
- older examples

This is the best way to determine whether the skill is actually improving the workflow.

## Where `$skill-creator` comes in

Once the team understands one well-scoped example, the natural next question is:

How do we create more of these without reinventing the packaging process every time?

This is where Codex's built-in `$skill-creator` matters.

## What `$skill-creator` is

`$skill-creator` is a system skill in Codex whose purpose is to help users create or update skills that extend Codex with specialized knowledge, workflows, or tool integrations.

The local skill definition is explicit about several principles:

- start with concrete examples
- be concise
- treat context as a shared scarce resource
- choose the right degree of freedom
- create only the files that actually help
- validate the skill before treating it as usable

That makes it more than a scaffolding script. It is an opinionated skill-design guide.

## The most important design lessons in the local `skill-creator` guidance

The local `skill-creator` skill includes several strong rules that are worth carrying forward into this walkthrough.

## 1. Concise is key

The skill says to treat the context window as a public good.

This is one of the best short summaries of skill design.

It means:

- do not explain what the model already knows
- do not dump whole manuals into `SKILL.md`
- do not create extra documentation just because humans like documentation
- keep the hot path lean

## 2. Match the degree of freedom to the task

The skill distinguishes between:

- high freedom: natural-language instructions when judgment is needed
- medium freedom: structured guidance or parameterized scripts
- low freedom: tightly constrained scripts when the workflow is fragile

That is a useful design lens for business skills too.

For example:

- a customer-facing explanation may need high freedom
- an approval-threshold check may need low freedom

## 3. Only add the files that support the job

The local guidance explicitly warns against adding extraneous documentation files such as:

- `README.md`
- `INSTALLATION_GUIDE.md`
- `CHANGELOG.md`

The reasoning is good:

- the skill should be optimized for another agent using it
- not for humans admiring the folder structure

This is also why Git history and PRs are a better place for evolution tracking than adding internal clutter to the skill directory itself.

## 4. Progressive disclosure is a design principle, not an implementation detail

The local guidance explicitly describes three levels:

1. metadata
2. `SKILL.md` body
3. bundled resources

That means the design of the file tree should follow context-management rules from the start.

## The `skill-creator` workflow in expanded form

The slide simplifies the workflow into:

1. gather examples
2. plan resources
3. draft `SKILL.md`
4. validate and iterate

The actual local skill guidance is more detailed.

## Step 1: understand the skill with concrete examples

This is one of the most important parts.

The skill recommends starting with examples of how the future skill will actually be used.

For a business skill, that means asking things like:

- What would a user say that should trigger the skill?
- What should count as in scope?
- What outputs should be returned?
- What examples should not trigger the skill?

This is powerful because many bad skills fail before they are even written. They fail in the example-definition step because the intended workflow is still fuzzy.

## Step 2: plan reusable contents

For each example, ask:

- what instructions are reusable?
- what references will the agent need repeatedly?
- what scripts would prevent repeated manual work?
- what template or asset should exist?

For a business skill, that often means separating:

- core method in `SKILL.md`
- policy or glossary material in `references/`
- example scenarios in `examples/`
- optional output template in `assets/`

## Step 3: initialize the skill

The local skill guidance explicitly recommends using the scaffold script:

```bash
scripts/init_skill.py <skill-name> --path <output-directory> [--resources scripts,references,assets] [--examples]
```

This creates:

- the skill folder
- a starter `SKILL.md`
- optional resource directories
- optional example files
- `agents/openai.yaml` metadata generation support

This is useful because it reduces structural drift and makes the packaging process more repeatable.

## Step 4: edit the skill

At this stage, the work becomes content design.

The local guidance is especially useful here:

- write imperative instructions
- put all "when to use" logic in the description
- keep the frontmatter limited to `name` and `description`
- move detailed information into references unless it is truly core

That last point is critical. Many first skills fail because the author tries to cram every detail into `SKILL.md`.

## Step 5: validate

The local guidance recommends:

```bash
scripts/quick_validate.py <path/to/skill-folder>
```

This checks basic structural correctness:

- YAML frontmatter
- required fields
- naming rules

This is not a complete test plan, but it is a valuable first gate.

## Step 6: iterate from real usage

This is where the skill becomes a product rather than a draft.

The local guidance emphasizes:

1. use the skill on real tasks
2. notice where it struggles
3. adjust instructions or resources
4. test again

That is exactly the right lifecycle for business skills as well.

## What `$skill-creator` can do for this team specifically

For a pricing and licensing team using Codex, `$skill-creator` can accelerate the first pass of a business skill by helping with:

- folder scaffolding
- draft skill naming
- trigger description drafting
- initial `SKILL.md` structure
- proposed reference pack
- initial test prompts

For example, the team could use it to scaffold:

- `deal-support-brief`
- `competitive-analysis-brief`
- `pricing-churn-risk-analyzer`

and then have human owners refine:

- actual trigger boundaries
- approved source material
- escalation language
- output style

## What `$skill-creator` does not replace

This boundary matters and should stay explicit:

`$skill-creator` does not replace:

- subject matter expertise
- policy ownership
- source approval
- governance
- production testing

It is a packaging accelerator, not an approval authority.

## A good operating model for using `$skill-creator`

The safest and most useful pattern is:

1. collect real examples from the team
2. ask Codex with `$skill-creator` to scaffold the skill
3. review the proposed file structure and trigger description
4. attach approved references
5. run validation and scenario tests
6. revise based on observed failure modes
7. only then publish to the shared skill library

That is a much better workflow than asking a model to "make a perfect skill" in one step.

## Practical summary

The example `deal-support-brief` skill teaches what a good business skill looks like.

`$skill-creator` then shows how Codex can help a team build more of them in a disciplined, repeatable way.

The important message is not "Codex can generate folders."

The important message is:

- start from real examples
- package only what is reusable
- keep instructions lean
- validate structure
- iterate from usage

That is what turns skill creation into an operating practice rather than a one-time prompt exercise.

## Sources

Primary sources:

- [OpenAI Codex skills](https://developers.openai.com/codex/skills/)
- [OpenAI Codex customization](https://developers.openai.com/codex/concepts/customization/)
- [OpenAI Codex best practices](https://developers.openai.com/codex/learn/best-practices/)

Local implementation source:

- Codex system skill: `/Users/kevin.bernstein/.codex/skills/.system/skill-creator/SKILL.md`

Related official context:

- [Anthropic complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)
- [Cursor Skills](https://cursor.com/docs/skills)
