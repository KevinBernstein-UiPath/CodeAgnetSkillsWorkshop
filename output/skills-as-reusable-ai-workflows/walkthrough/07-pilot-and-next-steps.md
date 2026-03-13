# Pilot And Next Steps

This file turns the presentation into an action plan.

Without a pilot plan, the deck risks ending as a conceptual discussion. With a pilot plan, it becomes an operating proposal.

## What the pilot is actually trying to prove

The goal is not to prove that AI can produce answers.

That is already established.

The goal is to prove that pricing and licensing expertise can be:

- packaged
- reused
- reviewed
- versioned
- improved over time

More specifically, the pilot is trying to answer five questions.

## 1. Can the team define skill boundaries clearly?

If not, the problem is probably not tooling. It is workflow definition.

## 2. Can the team turn policy and market knowledge into inspectable artifacts?

If not, references may still be too scattered or too implicit.

## 3. Do skill-backed outputs improve consistency enough to justify the effort?

If not, the workflow may be too rare, too broad, or too weakly structured.

## 4. Can the team govern the skills like products?

If not, the effort risks becoming a pile of clever prompts without ownership.

## 5. Does the pattern travel across tools?

Because the deck is intentionally generic, the pilot should reinforce that the important thing is not the label. It is the reusable workflow package.

## Pilot design principles

Before getting into the weekly plan, it helps to state a few design rules.

## Start narrow

The pilot should prefer:

- three bounded skills
- one owner per skill
- one source pack per skill

over:

- a huge catch-all assistant
- dozens of half-formed ideas

## Prefer reviewable workflows over ambitious automation

The first win should be:

- clearer output
- cleaner structure
- better use of approved references

not:

- maximum autonomy

## Validate the method before adding heavy integration

If the workflow is not yet clear, live system integration will not save it.

Start with:

- local files
- approved references
- static examples

Then add external connectivity later if it improves a method the team already trusts.

## Use Git from the start

Versioning should not be an afterthought.

Even pilot skills should live in a repo with:

- branches
- commits
- pull requests
- visible review

## Recommended pilot skill set

The current best starting set remains:

1. `deal-support-brief`
2. `competitive-analysis-brief`
3. `pricing-churn-risk-analyzer`

This set is strong because it covers three different workflow types.

## `deal-support-brief`

Tests:

- policy-backed recommendation
- approval and escalation logic
- structured internal brief output

## `competitive-analysis-brief`

Tests:

- research synthesis
- approved positioning discipline
- structured seller-ready summary

## `pricing-churn-risk-analyzer`

Tests:

- analytic interpretation
- evidence vs speculation discipline
- escalation around data ambiguity

Together, these three skills are diverse enough to prove the pattern without being so broad that the pilot becomes unmanageable.

## Suggested pilot roles

Even a lightweight pilot works better when responsibilities are explicit.

## Pilot sponsor

Usually a business leader or program lead who wants the capability and can clear blockers.

Owns:

- pilot scope
- stakeholder alignment
- success criteria

## Skill owner

One person per skill who owns:

- scope
- usefulness of outputs
- proposed updates

## Subject matter expert

Owns:

- correctness of policy or market references
- review of high-impact domain material

## Workflow operator

This can be the same person as the owner in a small pilot.

Owns:

- packaging the skill
- using `$skill-creator`
- organizing references and examples
- running validation scenarios

## Reviewer

Owns:

- independent quality challenge before publish

## Week-by-week plan

The 30-day pilot works well because it is short enough to stay focused and long enough to produce real artifacts.

## Week 1: choose the first three skills and gather source material

This week is about definition, not writing.

### Main decisions

- confirm the three pilot skills
- identify one owner for each
- define trigger boundaries
- define what "good output" means
- define escalation boundaries

### Artifacts to collect

- approved pricing or policy references
- competitive materials
- churn definitions or analytic notes
- example scenarios
- example outputs if they exist

### Key questions to answer

- What should trigger this skill?
- What should not trigger this skill?
- Which references are authoritative?
- What sections must every output include?
- Which parts require human review every time?

### Output of Week 1

By the end of Week 1, the team should have:

- three named skills
- a draft scope statement for each
- a reference pack for each
- at least two realistic example scenarios per skill

If the team does not have that by the end of Week 1, it is a signal that the workflow design is still too fuzzy.

## Week 2: scaffold the skills and draft the packages

This week is about turning the workflow into a concrete artifact.

### Use Codex with `$skill-creator`

For each skill, use Codex and `$skill-creator` to:

- propose a skill name
- draft the trigger description
- scaffold the folder
- create the initial `SKILL.md`
- propose a reference layout
- identify whether any scripts or assets are actually needed
- suggest validation prompts

### What humans should still decide

- whether the trigger description is too broad or too narrow
- whether the references are approved
- whether the output contract fits the business need
- whether the skill should stay instruction-only or include helper scripts

### Output of Week 2

By the end of Week 2, the team should have:

- a first draft of each skill
- initial file structure
- initial `SKILL.md`
- organized references
- example files
- initial validation plan

The most important thing is not polish. It is having a concrete package to test.

## Week 3: test on real scenarios

This is the week where the skill stops being an idea and starts being a product candidate.

### Run realistic scenarios

For each skill, run:

- obvious trigger examples
- paraphrased trigger examples
- near-miss examples that should not trigger
- representative working scenarios

### What to evaluate

- trigger accuracy
- output structure
- reference usage
- quality of reasoning
- explicitness of assumptions
- escalation behavior
- reviewer effort needed to approve or correct the output

### Keep sessions clean

Use separate sessions or sub-agents for noisy exploratory work.

That preserves a cleaner main thread and aligns with the context-hygiene guidance from current Codex and other agent docs.

### Output of Week 3

By the end of Week 3, the team should have:

- a failure log for each skill
- proposed fixes
- updated trigger descriptions where needed
- early evidence of whether the skill is outperforming prompt-only behavior

## Week 4: refine, version, and publish to the first user group

This is the week to convert lessons into a stable first release.

### Refine

Use the Week 3 findings to:

- tighten descriptions
- clean up `SKILL.md`
- remove unnecessary reference noise
- add missing examples
- clarify escalation language

### Version

Use Git and GitHub to:

- commit the refined skill state
- open or finalize review
- tag the pilot-approved version if useful

### Publish

The first user group should be small and intentional.

Examples:

- the pricing super-user cohort
- a small commercial strategy group
- one deal-desk style reviewer pool

### Output of Week 4

By the end of Week 4, the team should have:

- three reviewed pilot skills
- initial usage guidance
- Git history and review trail
- a decision on which skills are ready to expand

## Suggested pilot metrics

The pilot should measure outcomes that matter operationally, not vanity metrics.

## Efficiency metrics

- time to prepare a deal brief
- time to build a competitive summary
- time to produce a churn-risk narrative

## Consistency metrics

- how similar outputs are across different operators
- whether required sections are consistently present
- whether escalation boundaries are consistently stated

## Quality metrics

- reviewer correction rate
- missing-reference rate
- approval-path omission rate
- unsupported-claim rate

## Adoption metrics

- number of times each skill is used
- whether users choose the skill without manual reminding
- which follow-up questions occur most often

## A simple success definition

The pilot is successful if it shows most of the following:

- faster preparation for repeated workflows
- more consistent structure across users
- fewer missing escalation notes
- less repeated policy explanation from experts
- clear evidence that the packaged workflow is better than prompt-only use

## Common pilot risks

The main risks are usually not model-related. They are design-related.

## Risk 1: the skills are too broad

Symptom:

- everything sounds impressive but nothing triggers reliably

Mitigation:

- narrow scope aggressively

## Risk 2: the references are not authoritative

Symptom:

- outputs sound polished but reviewers do not trust them

Mitigation:

- define approved source sets in Week 1

## Risk 3: the team confuses a draft with a production artifact

Symptom:

- people begin relying on unreviewed output

Mitigation:

- label pilot status clearly
- require review

## Risk 4: the pilot measures enthusiasm instead of workflow improvement

Symptom:

- people say the tool is exciting, but the team cannot explain what got better

Mitigation:

- define metrics before testing

## Risk 5: too much integration too early

Symptom:

- time is spent wiring systems before the workflow itself is stable

Mitigation:

- validate the method first, then add live connections later

## What should happen after the 30-day pilot

At the end of the pilot, the team should not simply say "it worked" or "it didn't work."

It should make specific decisions.

## Decision 1: which skills should advance

Some skills may be ready for a broader group.

Others may need:

- narrower scope
- better references
- better output contracts

## Decision 2: which references need a stronger maintenance model

The pilot may reveal that:

- policy docs are too scattered
- competitive notes are outdated
- churn definitions are inconsistent

That is valuable learning even beyond the skills themselves.

## Decision 3: whether MCP or deeper tooling should be added

Only after the workflow proves useful should the team ask:

- should we connect live data?
- should we add retrieval from a shared system?
- should we automate parts of this?

## Decision 4: what governance model should become permanent

By the end of the pilot, the team should know whether it wants:

- one shared repo
- named owners
- review requirements
- release tags
- quarterly review cadence

## A practical long-term path

If the pilot is successful, the likely next path is:

1. publish the first three skills to a wider internal audience
2. add a fourth and fifth skill only after the first three are stable
3. improve the Git/GitHub review process
4. add live-system access only where it clearly improves a validated workflow
5. turn stable repeated workflows into automations later if needed

That order matters.

The team should resist the temptation to scale chaos.

## Final takeaway

The durable shift is still the same:

> The goal is to make pricing expertise reusable, not just promptable.

The pilot is simply the shortest disciplined path for proving that idea with real artifacts, real reviews, and real business workflows.

## Sources

Primary sources:

- [OpenAI Codex customization](https://developers.openai.com/codex/concepts/customization/)
- [OpenAI Codex skills](https://developers.openai.com/codex/skills/)
- [OpenAI Codex best practices](https://developers.openai.com/codex/learn/best-practices/)
- [OpenAI Codex multi-agents](https://developers.openai.com/codex/concepts/multi-agents/)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills](https://cursor.com/docs/skills)
- [Anthropic complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)
- [About GitHub and Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)
- [About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests?platform=linux)

Supplementary practitioner framing:

- [Claude Code for Everything, Finally](https://hannahstulberg.substack.com/p/claude-code-for-everything-finally)
- [Claude Code for Everything: How the AI coding machine really works](https://hannahstulberg.substack.com/p/claude-code-for-everything-how-the)
