# Governance And Good Candidates

This file covers the final operating-model layer of the deck.

If the mechanics chapter explains how skills work, this chapter explains how they stay trustworthy once people start depending on them.

That matters because a skill that influences:

- pricing recommendations
- approval paths
- competitive positioning
- churn interpretation
- seller-ready messaging

is no longer just an experiment.

It is an operational asset.

## A skill is a product, not just a prompt

This is the most important governance claim in the deck.

The skill pattern becomes genuinely useful when teams stop treating it like saved prompt engineering and start treating it like an internal product.

That shift has several consequences.

## A real product has an owner

Someone is accountable for:

- scope
- reference quality
- updates
- review timing

## A real product has tests

It should not be enough to say "it seems to work."

The team should know:

- when it should trigger
- when it should not trigger
- what output it should produce
- how it performs against baseline behavior

## A real product has boundaries

The skill should make clear:

- what it can help with
- what it cannot decide
- when escalation is needed

## A real product has a revision history

This is where Git and GitHub become natural companions to skill governance.

The skill should evolve visibly, reviewably, and reversibly.

## Why governance is especially important for commercial workflows

Governance matters in all domains, but it matters more when workflows touch:

- pricing policy
- contract interpretation
- approval thresholds
- churn narratives
- seller or customer messaging

In these settings, a weak skill can fail in subtle but costly ways:

- it may sound confident while applying stale policy
- it may understate approval requirements
- it may overstate competitive claims
- it may imply causality where only correlation exists

This is why a production-quality business skill must be more than a nicely phrased prompt.

## Testing layers

The deck uses three layers because they are easy to teach and operationally useful.

Those layers can be expanded into a real test strategy.

## Layer 1: trigger tests

Trigger testing answers a simple but critical question:

Does the skill activate when it should and stay inactive when it should not?

This is the first quality gate because a beautifully written workflow is useless if the system fails to invoke it at the right times.

### What to test

- obvious trigger phrases
- paraphrased trigger phrases
- related but out-of-scope prompts
- borderline prompts

### Why this matters

Most early skill failures are actually description failures.

Symptoms:

- the skill never fires
- the skill fires too often
- the skill competes with the wrong workflow

### Example trigger tests for a deal-support skill

Should trigger:

- "Prepare a deal support brief for this renewal."
- "What packaging motion should we recommend here?"
- "Which approvals might this deal need?"

Should not trigger:

- "Give me a general overview of our pricing philosophy."
- "Summarize this unrelated customer-success note."

### What success looks like

The skill is:

- discoverable
- specific
- reliable on paraphrases
- quiet outside its lane

## Layer 2: functional tests

Functional testing checks whether the skill behaves correctly after it triggers.

### What to verify

- the workflow steps are followed
- the correct references are consulted
- the output structure is consistent
- assumptions are surfaced
- escalation points are called out when needed

### Why this matters

Many skills trigger correctly but still fail functionally because they:

- skip a reference
- fail to apply the intended sequence
- produce vague outputs
- omit risk statements

### Example functional checks for a churn-risk skill

- Did the skill clearly identify the pricing change in scope?
- Did it distinguish evidence from speculation?
- Did it note alternative explanations for churn?
- Did it return a structured summary rather than a vague essay?

## Layer 3: performance comparisons

This layer asks the question many teams forget to ask:

Is the skill actually better than not having the skill?

That comparison can be against:

- prompt-only baseline behavior
- previous team process
- human-generated output
- prior skill version

### Criteria to compare

- speed
- consistency
- readability
- completeness
- escalation quality
- reviewer effort required

This layer is especially important because a skill can be "correct enough" and still not justify the maintenance cost unless it clearly improves the workflow.

## Additional test categories worth using in practice

The three layers above are enough for the deck, but real teams often benefit from two more categories.

## Negative tests

These verify the skill does not do unsafe or out-of-scope things.

Examples:

- invent missing policy
- imply approval where none was granted
- produce customer-facing claims that exceed approved messaging
- treat data gaps as certainty

## Regression tests

These verify that future edits do not quietly break known-good behavior.

A simple regression set can be:

- 5 trigger examples
- 5 non-trigger examples
- 5 representative task scenarios

Run them again every time the skill changes materially.

## Governance controls

The deck lists six controls because they are simple enough to teach and strong enough to matter.

Each one deserves explanation.

## 1. Named owner

Every production skill needs a primary owner.

The owner is accountable for:

- scope discipline
- source quality
- approving or coordinating updates
- deciding when the skill is ready to publish

Without this, the skill becomes everybody's asset and nobody's responsibility.

## 2. Approved reference sources

The team should know which files or systems are authoritative.

For example:

- pricing policy doc is authoritative
- battlecard deck is authoritative
- approved messaging sheet is authoritative
- ad hoc Slack messages are not authoritative

This matters because a skill can only be as trustworthy as the material it is allowed to rely on.

## 3. Version and review date

Skills drift over time because policies change, packages change, thresholds move, and messaging evolves.

Every production skill should therefore have:

- a visible current version in Git history or release tags
- a most recent review date
- an understood review cadence

This does not mean stuffing a `CHANGELOG.md` into the skill folder. It usually means using Git/GitHub properly and tracking release state outside the runtime hot path.

## 4. Defined test cases

The team should know which prompts and scenarios define "good enough."

Without this, every change becomes subjective.

## 5. Escalation boundaries

The skill must clearly distinguish between:

- what it can recommend
- what it can summarize
- what still requires a human approver or subject matter expert

This is especially important in commercial workflows.

## 6. Review cadence

Even a good skill becomes stale if nobody revisits it.

Review cadence might be:

- monthly during pilot
- quarterly after stabilization
- immediately after major pricing or policy change

The exact rhythm matters less than the fact that one exists.

## A practical operating model for governance

In practice, a governed skill usually needs more than one person around it.

## Suggested roles

### Business owner

Owns:

- scope
- output usefulness
- policy intent

### Source owner or SME

Owns:

- correctness of policy or market reference material

### AI workflow owner

Owns:

- packaging quality
- trigger behavior
- test discipline

### Reviewer

Owns:

- independent challenge before publish

In small teams, one person may play multiple roles. The point is that the responsibilities still need to exist.

## Failure modes to actively watch for

Teams are often good at imagining success and bad at imagining drift.

The following failure modes are common.

## Over-broad triggering

Symptoms:

- the skill activates on loosely related requests
- users lose trust because the wrong workflow keeps loading

Fix:

- tighten the description
- add more negative tests

## Undertriggering

Symptoms:

- users keep manually invoking the skill
- paraphrases fail to activate it

Fix:

- widen and sharpen the description
- add more real trigger phrases

## Reference drift

Symptoms:

- output sounds polished but reflects outdated policy

Fix:

- define authoritative sources
- require review cadence
- use Git/GitHub review on reference changes

## Context bloat

Symptoms:

- `SKILL.md` becomes huge
- behavior gets noisy
- the skill is hard to maintain

Fix:

- move detail into references
- split the skill
- use sub-agents for noisy sub-work

## Hidden system dependence

Symptoms:

- the skill only works when one expert provides missing undocumented context

Fix:

- document or package the missing knowledge
- delay building the skill if the workflow is still too implicit

## False authority

Symptoms:

- the skill sounds decisive in areas where escalation is actually required

Fix:

- add explicit escalation instructions
- include required approvals in the output contract

## Operating rhythm: plan first, then execute

The current deck includes a short operating rule:

> Plan first, choose the right approval level, and split unrelated work into separate sessions or sub-agents.

That sentence is doing a lot of work.

## Plan first

This is consistent with current OpenAI best-practices guidance for complex tasks and with practitioner experience in long-running agent workflows.

Planning first helps teams answer:

- what exactly is being built
- what the skill should trigger on
- what references are allowed
- what the output must contain
- how success will be judged

## Choose the right approval level

Some workflows can be mostly autonomous.

Others require:

- human review before publish
- policy owner review
- legal or commercial approval

The skill should be placed at the right level of autonomy for its risk.

## Split unrelated work

This is partly a context-management principle and partly a governance principle.

Unrelated exploration, messy analysis, or side questions should not pollute the same working thread that is producing a policy-sensitive output.

Using separate sessions or sub-agents makes the main workflow cleaner and easier to trust.

## Good skill candidate vs bad skill candidate

The final slide of the deck simplifies this into a clear contrast because teams need a practical filter for where to start.

## Good first candidates

Good first skills are usually:

- narrow
- frequent
- reviewable

The deck highlights three especially important traits.

### Known inputs and clear outputs

If the team can define what comes in and what should come out, the workflow is much easier to package.

### Fast human review

If a reviewer can inspect the output quickly, iteration becomes much more practical.

### Important domain language

If terminology and policy nuance matter, skills add real value because they package local expertise.

### Strong examples

- deal briefs
- churn summaries
- competitive analysis briefs
- policy change explainers

## Bad first candidates

Bad first skills are often:

- too broad
- dependent on hidden state
- difficult to verify

The deck specifically warns against workflows that:

- span too many unrelated tasks
- depend on system state the model cannot reliably access
- ask the agent to make final high-stakes decisions without review

### Weak examples

- "answer every licensing question"
- "be the commercial copilot for everything"
- "decide the final pricing motion automatically"

These may be long-term ambitions, but they are poor first products.

## A simple candidate scorecard

Before building a skill, ask five questions.

### 1. Can we name the trigger clearly?

If not, the workflow is still too fuzzy.

### 2. Can we describe the workflow in a short sequence?

If not, the method is still implicit or overly broad.

### 3. Do we have approved references?

If not, the skill may amplify uncertainty instead of reducing it.

### 4. Can we define the output?

If not, review and validation will be weak.

### 5. Can a human review the result quickly?

If not, the skill may not be a good starting candidate.

If the answer is "no" to several of these, the workflow probably needs more design work before it becomes a skill.

## What "production ready" should mean

A production-ready skill does not need to be perfect.

It does need to be:

- scoped
- tested
- owned
- versioned
- reviewable
- explicit about escalation

That is a much higher bar than a useful one-off prompt, and that is exactly the point.

## Practical summary

Governance is not overhead added after the fact.

It is part of what makes the skill pattern valuable for real business workflows.

If the team cannot clearly define:

- the trigger
- the workflow
- the references
- the output
- the review boundary

then the skill is probably not ready yet.

If the team can define those clearly, it is already much closer to a durable internal product than to a clever prompt.

## Sources

Primary sources:

- [OpenAI Codex customization](https://developers.openai.com/codex/concepts/customization/)
- [OpenAI Codex skills](https://developers.openai.com/codex/skills/)
- [OpenAI Codex best practices](https://developers.openai.com/codex/learn/best-practices/)
- [OpenAI Codex multi-agents](https://developers.openai.com/codex/concepts/multi-agents/)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Subagents](https://cursor.com/docs/subagents)
- [Anthropic complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)

Supplementary practitioner framing:

- [Claude Code for Everything, Finally](https://hannahstulberg.substack.com/p/claude-code-for-everything-finally)
- [Claude Code for Everything: How the AI coding machine really works](https://hannahstulberg.substack.com/p/claude-code-for-everything-how-the)
