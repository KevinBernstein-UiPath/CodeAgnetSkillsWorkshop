# Business Skill Use Cases

This file translates the deck's mechanics into the workflows that matter most for pricing, licensing, commercial strategy, and field enablement.

The goal is not to brainstorm an endless catalog of ideas.

The goal is to identify the kinds of business workflows that are:

- repeated often enough to justify packaging
- important enough that consistency matters
- structured enough that a human can review them
- documentable enough that the workflow can be externalized from one expert's head

## Why business skills deserve their own design language

A business skill is not fundamentally different from an engineering skill.

The same pattern still applies:

- metadata
- instructions
- references
- examples
- optional helper logic
- output expectations

What changes is the shape of the content.

Instead of repository conventions or test commands, a business skill may care about:

- pricing policy
- commercial terms
- discount thresholds
- competitor notes
- churn definitions
- field-approved messaging
- escalation boundaries

This is why the deck's business section is important. It proves that the skill model is not only for code workflows.

## The anatomy of a business skill

The deck uses a five-part business-friendly frame:

- triggers
- inputs
- references
- workflow
- outputs

That framing is simple enough for non-engineers to reason about, but it still maps cleanly to the deeper skill architecture.

## Triggers

These are the requests or situations that should cause the skill to activate.

Examples:

- "Prepare a deal support brief for this opportunity."
- "Research and summarize a competitive analysis on this competitor."
- "Analyze whether recent pricing changes are contributing to churn."

Good trigger descriptions are critical because they determine whether the skill is actually reusable rather than merely well written.

## Inputs

Inputs are the pieces of information the workflow needs to operate.

Examples:

- customer profile
- current product mix
- opportunity stage
- requested discount
- competitor mentioned in the deal
- cohort-level churn signal
- renewal date
- deployment preference

If inputs are not known, the skill should be explicit about what assumptions it is making and what data gaps remain.

## References

These are the skill's source materials.

Examples:

- pricing policy
- SKU glossary
- competitive battlecards
- approval matrix
- churn definitions
- packaged offer maps
- deal history patterns
- renewal playbooks

In business settings, references are often the highest-value part of the skill because they externalize material that usually lives in scattered files and oral tradition.

## Workflow

This is the reusable method the skill follows.

Examples:

- classify the scenario
- retrieve relevant policies
- compare current request to thresholds or patterns
- generate options
- explain tradeoffs
- flag approval or escalation requirements

## Outputs

Outputs should be deliberate and reviewable.

Examples:

- recommendation
- assumptions
- escalation items
- required approvals
- seller-ready explanation
- customer-safe narrative
- research brief
- summary of evidence

The more checkable the output, the more governable the skill becomes.

## What makes a business skill a good early candidate

The strongest early business skills share several traits.

### 1. The workflow repeats

If a request only happens twice a year, it may not be the right place to start.

### 2. The task is bounded

The skill should solve a clearly named job rather than try to be the entire pricing organization in one file.

### 3. The output is reviewable

A human should be able to inspect the result and say:

- yes, this is right
- no, this missed a rule
- this assumption needs escalation

### 4. The workflow depends on domain language or policy

This is exactly where skills outperform generic prompting.

### 5. The source material can be packaged

If the workflow depends entirely on invisible system state or undocumented expert judgment, it is harder to build as a first skill.

## Why the rewritten use cases are stronger than generic "licensing assistant" ideas

One of the most useful changes to the deck was replacing a broad catch-all framing with more specific workflows.

This is a major improvement because teams often jump too quickly to vague ambitions such as:

- "build a licensing AI"
- "make a pricing copilot"
- "have one assistant for all commercial questions"

Those ideas sound ambitious, but they are difficult to implement well because they are:

- too broad
- hard to test
- hard to govern
- hard to scope
- hard to review

By contrast, the current set of use cases is sharper.

Each one names a distinct workflow with:

- a clear trigger
- a likely reference set
- a likely output structure
- a plausible human review loop

That is exactly what good skill design requires.

## Primary use case 1: Deal Support Brief Builder

This is the strongest anchor use case in the deck because it combines policy interpretation, context synthesis, and practical output formatting.

## What it does

A `deal-support-brief` skill would take a live or draft opportunity and turn it into a structured internal brief.

That brief might include:

- recommended path
- decision context
- risks
- approval needs
- competitor framing
- talk track for the seller or pricing partner

## Why it is strong

This is a strong early skill because:

- the workflow is common
- the output format can be standardized
- the required references are usually document-based
- the result is valuable before any deeper automation is added

## Typical triggers

- "Prepare a deal support brief for this renewal."
- "Summarize the commercial options for this opportunity."
- "What packaging path should we recommend here?"
- "What approvals are likely required for this request?"

## Likely inputs

- account name and profile
- current products or SKU mix
- opportunity type
- renewal or net-new context
- requested pricing structure
- deployment preference
- strategic importance
- competitor pressure

## Likely references

- SKU rules
- commercial terms guide
- approval thresholds
- exception policy
- account context notes
- competitor positioning notes

## Likely workflow

1. Summarize the scenario.
2. Identify the pricing or packaging decision to be made.
3. Pull relevant policy and commercial rules.
4. Compare the request to standard patterns.
5. Identify risks and required approvals.
6. Produce a short structured brief.

## Likely outputs

- recommendation
- decision context
- assumptions
- risks
- required approvals
- seller-ready talk track

## Human review questions

- Did the skill classify the scenario correctly?
- Did it apply the right pricing rules?
- Did it miss any approval threshold?
- Is the talk track aligned to approved messaging?

## Primary use case 2: Competitive Analysis Brief

This skill shifts from internal policy interpretation toward market-facing synthesis.

## What it does

A `competitive-analysis-brief` skill would package available knowledge about a competitor, competitor packaging model, or account-specific competitive pressure into a usable internal brief.

## Why it is strong

This is a strong skill because the work is often repeated and time-sensitive, yet the underlying materials are usually fragmented across:

- battlecards
- analyst notes
- prior deal notes
- sales enablement docs
- pricing comparisons

A skill helps turn that fragmented corpus into a consistent output.

## Typical triggers

- "Research and summarize a competitive analysis on Competitor X."
- "Create a short account-level competitive brief for this deal."
- "How should we position against this packaging model?"
- "Summarize competitor pricing pressure on this opportunity."

## Likely inputs

- competitor name
- customer segment
- deal stage
- relevant product area
- known objections
- known competitive claims

## Likely references

- competitive battlecards
- pricing and packaging comparisons
- approved positioning language
- win-loss summaries
- previous field notes

## Likely workflow

1. Identify the competitor and scenario.
2. Pull the most relevant comparison material.
3. Summarize packaging and pricing differences.
4. Extract implications for the current deal.
5. Produce seller-ready positioning guidance.

## Likely outputs

- short competitive summary
- packaging comparison
- likely customer concerns
- recommended positioning angles
- caution notes on unsupported claims

## Human review questions

- Is the comparison current enough?
- Is any claim overstated?
- Does the output stay within approved positioning?
- Is the advice useful for the actual field scenario?

## Primary use case 3: Pricing Churn Risk Analyzer

This is the most analytically interesting skill in the current portfolio.

## What it does

A `pricing-churn-risk-analyzer` skill would assess whether pricing changes, discount withdrawal, packaging changes, or migration motions are likely contributing to churn risk.

This is not the same as predicting churn numerically.

At least initially, the skill is better understood as a structured interpretation workflow:

- summarize the signal
- connect it to pricing or packaging changes
- explain plausible drivers
- recommend follow-up or escalation

## Why it is strong

This is a high-value early skill because many organizations can see churn symptoms, but struggle to consistently interpret whether pricing is actually a contributing factor.

The workflow is often repeated in ad hoc form by:

- pricing
- finance
- renewals
- customer success
- product marketing

Packaging that reasoning into a repeatable method can improve both consistency and communication quality.

## Typical triggers

- "Analyze whether recent pricing changes are driving churn."
- "Summarize churn risk after this packaging change."
- "Compare churn patterns before and after the pricing update."
- "Build a short narrative on whether price is the likely churn driver."

## Likely inputs

- segment or cohort
- timing of pricing change
- plan migration history
- usage trend
- renewal behavior
- win-loss or churn notes
- discount history

## Likely references

- churn definitions
- pricing change logs
- packaging history
- renewal playbooks
- cohort analysis guidance
- historical scenario notes

## Likely workflow

1. Define the customer segment or scenario.
2. Identify the pricing or packaging change in scope.
3. Compare observed churn or retention signals.
4. Look for confounders and alternative explanations.
5. Produce a cautious structured interpretation.

## Likely outputs

- summary of observed risk
- evidence supporting or weakening a pricing hypothesis
- assumptions and data limitations
- recommended next questions or follow-up analysis
- customer-safe or internal-safe explanation as needed

## Human review questions

- Did the skill separate evidence from speculation?
- Did it over-attribute churn to pricing?
- Were confounders considered?
- Are the limitations explicit?

## Additional strong candidates

The deck includes several additional candidates because a portfolio should not depend on only one workflow type.

## Discount Exception Comparator

Purpose:

- compare a requested exception to policy and analogous historical cases

Strong because:

- the logic is repeated
- the comparison is highly structured
- the human reviewer usually knows what "reasonable" looks like

## Competitive Positioning Explainer

Purpose:

- translate competitor pricing or packaging differences into approved field language

Strong because:

- it packages messaging discipline
- it reduces improvisation risk
- it is easy to review against approved material

## Renewal Risk Story Builder

Purpose:

- produce a narrative tying adoption, value, pricing, and churn signals into a renewal recommendation or storyline

Strong because:

- many teams do this manually and inconsistently
- the output is highly reusable
- it helps align internal stakeholders before customer conversations

## Pricing Change Translator

Purpose:

- explain pricing or packaging changes in clear business language

Strong because:

- it is common
- it is highly template-friendly
- it improves internal enablement and customer-facing communication

## Policy Change Summarizer

Purpose:

- turn policy updates into short field-ready summaries

Strong because:

- policy documents are often too long
- the field needs change impact, not only raw redlines

## Deal Pattern Synthesizer

Purpose:

- identify repeatable patterns across wins, losses, approvals, and churn signals

Strong because:

- it turns messy historical material into reusable guidance

Harder because:

- source quality and comparability may vary

## How to prioritize the portfolio

It is useful to think about the portfolio in three buckets.

## 1. Decision-support skills

These help a user decide what to do.

Examples:

- `deal-support-brief`
- `pricing-churn-risk-analyzer`
- `discount-exception-comparator`

## 2. Explain-and-package skills

These help a user turn complex information into consistent communication.

Examples:

- `competitive-positioning-explainer`
- `renewal-risk-story-builder`
- `pricing-change-translator`

## 3. Research-and-summarize skills

These help a user gather and condense information.

Examples:

- `competitive-analysis-brief`
- `policy-change-summarizer`
- `deal-pattern-synthesizer`

For a first pilot, it is smart to choose one skill from each bucket rather than three nearly identical ones.

That gives the team a broader test of the pattern.

## Recommended starting set

The current recommended starting set remains:

1. `deal-support-brief`
2. `competitive-analysis-brief`
3. `pricing-churn-risk-analyzer`

That mix is strong because it tests three different value types:

- internal decision support
- research synthesis
- analytic interpretation

It also exposes three different dependency patterns:

- policy-heavy workflow
- reference-heavy workflow
- data-interpretation-heavy workflow

## Why live-system integration should come later, not first

Many teams instinctively want to start by wiring the agent into every system.

That is usually the wrong first move.

A better order is:

1. define the workflow
2. define the references
3. define the output
4. test the skill on local or document-based inputs
5. add MCP or other integrations only when they clearly improve a validated method

This mirrors the broader Codex customization guidance: start with instructions, then skills, then external system connections, then more advanced delegation patterns.

For business teams, that sequence is especially important because it prevents integration complexity from masking workflow ambiguity.

## A business skill is not a decision replacement

This boundary should stay explicit.

Business skills can support:

- classification
- summarization
- option generation
- explanation
- escalation identification

They should not be positioned as autonomous final approvers for high-stakes commercial decisions.

That is why outputs should typically include:

- assumptions
- evidence
- risks
- required approvals
- escalation items

The skill is improving the quality and consistency of the recommendation path, not eliminating governance.

## What a weak business skill looks like

A weak candidate often has one or more of these traits:

- too broad
- hidden inputs
- unclear output
- hard-to-review recommendations
- no stable reference base

Examples:

- "answer any licensing question"
- "be the commercial copilot for everything"
- "make final pricing decisions automatically"

Those are not impossible long-term ambitions, but they are poor starting skills.

## Practical summary

Business teams should look for workflows that are:

- frequent
- bounded
- policy-aware
- reference-backed
- structured enough to review

That is why competitive analysis, deal support, and churn-oriented pricing analysis are such strong examples. They are not trivial, but they are packageable.

## Sources

Primary product documentation that informs the business-skill framing:

- [OpenAI Codex customization](https://developers.openai.com/codex/concepts/customization/)
- [OpenAI Codex skills](https://developers.openai.com/codex/skills/)
- [OpenAI Codex best practices](https://developers.openai.com/codex/learn/best-practices/)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills](https://cursor.com/docs/skills)
- [Anthropic complete guide to building skills for Claude](https://claude.com/blog/complete-guide-to-building-skills-for-claude)

Supplementary practitioner framing:

- [Claude Code for Everything, Finally](https://hannahstulberg.substack.com/p/claude-code-for-everything-finally)
- [Claude Code for Everything: How the AI coding machine really works](https://hannahstulberg.substack.com/p/claude-code-for-everything-how-the)
