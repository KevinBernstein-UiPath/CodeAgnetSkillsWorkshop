Below is a PRD you can hand directly to Codex to create the presentation deck. I tuned it for UiPath pricing and licensing business users, at a power-user level, with a vendor-agnostic framing and hands-on exercises.

A few design choices behind this PRD:
UiPath’s product strategy emphasizes simplifying pricing and packaging, reducing license complexity, and better aligning value capture with value realization, which makes pricing/licensing a strong fit for training on repeatable agent workflows and skills.  ￼ The Anthropic and OpenAI docs also converge on the same core idea: skills are packaged instructions plus optional code/resources, discovered via metadata first and loaded progressively only when relevant.  ￼

PRD: Training Deck for Business Users on Coding Agents, Skills, and Vibe Coding

1. Product title

Coding Agents for Business Power Users: Skills, Mental Models, and Vibe Coding for Pricing & Licensing Teams

2. Objective

Create a presentation deck for a live training session that teaches UiPath pricing and licensing business users how to use coding agents productively for personal workflow acceleration, with deep emphasis on skills as the main mechanism for making agent behavior reusable, structured, and reliable.

The deck should help attendees:
	•	understand what coding agents are and are not
	•	understand the mental models behind skills
	•	compare skills conceptually across Claude and Codex without becoming tool-specific
	•	identify personal productivity workflows that are good candidates for skills
	•	learn how to create, refine, and test a skill
	•	practice “vibe coding” safely and effectively for non-developer use cases
	•	leave with enough context to begin building their own lightweight use cases

This is not a software-engineering training. It is a power-user training for technical business users.

3. Audience

Primary audience:
	•	UiPath pricing team
	•	UiPath licensing team
	•	adjacent business operations users with similar workflow patterns

Audience assumptions:
	•	above-average technical fluency
	•	comfortable with spreadsheets, structured logic, system workflows, pricing constructs, and process reasoning
	•	not professional developers
	•	willing to learn practical agent workflows
	•	likely already familiar with LLM prompting, but not necessarily with coding agents, agent tools, or skills

4. Primary user problem

Pricing and licensing professionals repeatedly perform semi-structured, logic-heavy work:
	•	comparing pricing constructs
	•	summarizing packaging changes
	•	turning policy text into decision trees
	•	analyzing exceptions and edge cases
	•	creating structured internal documentation
	•	transforming messy inputs into standardized outputs
	•	building small repeatable helpers for recurring analysis

Prompting alone often produces one-off results. Users need a better model for turning recurring workflows into reusable agent capability.

5. Why this matters for UiPath

Use UiPath-specific examples because pricing and packaging simplification is strategically important internally, including reducing fragmented commercial constructs and consolidating license concepts.  ￼ Pricing & Strategy is also explicitly called out as a distinct internal stakeholder group in the SFDC intake program design.  ￼

The deck should position coding agents and skills as a way to improve:
	•	personal throughput
	•	consistency of outputs
	•	workflow repeatability
	•	quality of reasoning scaffolds
	•	reuse of domain expertise

6. Core concept framing to teach

6.1 What a coding agent is

A coding agent is not just “chat that writes code.” It is a system that can reason through tasks, use tools, follow workflows, read files, generate artifacts, and execute structured steps.

6.2 What a skill is

A skill is a reusable package of workflow knowledge. In both Claude and Codex, a skill is fundamentally a directory with a SKILL.md file and optional scripts/resources; both platforms rely on metadata and progressive loading so the full instructions are only pulled in when relevant.  ￼

6.3 Mental models to emphasize

Teach these explicitly:
	1.	Skills as recipes, not brains
The model is still doing the reasoning; the skill gives it a repeatable recipe.
	2.	Skills as reusable operating procedures
A skill is the “how we do this here” layer.
	3.	Skills as packaging for judgment
They bundle domain heuristics, workflows, examples, and quality checks.
	4.	Skills as triggerable workflow modules
Good skills have clear boundaries, clear triggers, and a clear outcome.
	5.	Vibe coding as accelerated prototyping, not blind trust
Vibe coding is useful when the user can evaluate output quality and iterate quickly. It is weak when users cannot inspect the result.

7. Source-informed content requirements

The deck must accurately reflect the current official documentation themes.

7.1 Claude skills concepts to incorporate

Include these ideas:
	•	Skills extend Claude with specialized expertise.  ￼
	•	Claude skills use progressive disclosure: metadata first, instructions when triggered, resources as needed.  ￼
	•	A skill uses SKILL.md with YAML frontmatter containing at least name and description.  ￼
	•	Good skills are concise, structured, and tested with real usage.  ￼
	•	Enterprise rollout should include evaluation suites, recall/selection discipline, and limits on too many simultaneously loaded skills.  ￼

7.2 OpenAI Codex skills concepts to incorporate

Include these ideas:
	•	Codex skills package instructions, resources, and optional scripts.  ￼
	•	Codex also uses progressive disclosure, starting from metadata and loading SKILL.md only when the skill is selected.  ￼
	•	Codex skills can be invoked explicitly or implicitly.  ￼
	•	Clear descriptions matter because implicit invocation depends on the description.  ￼
	•	Best practices include narrow focus, preferring instructions over scripts unless determinism is needed, and writing explicit inputs/outputs.  ￼

7.3 Anthropic guide themes to incorporate

Include these ideas:
	•	Skills are especially useful for repeatable workflows.  ￼
	•	Skills are a folder with SKILL.md, optional scripts, references, and assets.  ￼
	•	Skills and tool integrations should be explained as “tools give access; skills give workflow knowledge.”  ￼
	•	Strong skill design starts from 2–3 concrete use cases, trigger conditions, workflow steps, and success criteria.  ￼

8. Recommended session format

Design the deck for a 90-minute live workshop.

Recommended breakdown:
	•	15 min: foundations and mental models
	•	20 min: deep dive on skills
	•	15 min: vibe coding for business users
	•	20 min: live demos
	•	15 min: hands-on exercise
	•	5 min: wrap-up and next steps

Why 90 minutes:
	•	deep enough to cover skills properly
	•	enough room for a live build/demo
	•	enough room for one meaningful exercise without rushing

9. Presentation output requirements

Create a slide deck, not a document.
Target 18–24 slides.
Tone should be:
	•	practical
	•	sharp
	•	power-user friendly
	•	business-relevant
	•	not academic
	•	not beginner-generic

The deck should feel like:
	•	“this is a toolset I can start using tomorrow”
not
	•	“this is a broad AI trends lecture”

10. Presentation structure

Section 1: Opening and framing

Slides:
	1.	Title slide
	2.	Why this matters for pricing and licensing teams
	3.	What attendees will be able to do after the session

Section 2: What coding agents are

Slides:
4. From prompting to agentic work
5. What makes a coding agent different from normal chat
6. Where business users should and should not use coding agents

Section 3: Mental models for skills

Slides:
7. What a skill is
8. Skills as recipes / SOPs / reusable workflow packaging
9. Progressive disclosure and why it matters
10. Skills vs prompts vs templates vs tools vs automations

Section 4: Vendor-agnostic skills deep dive

Slides:
11. Common architecture across Claude and Codex
12. How skill triggering works: explicit vs implicit
13. Anatomy of a good skill
14. When to use instruction-only skills vs script-backed skills
15. How to evaluate whether a skill is working

Section 5: Vibe coding for business users

Slides:
16. What vibe coding is
17. Where vibe coding shines for pricing/licensing work
18. Where vibe coding breaks
19. Safe operating model for non-developers

Section 6: UiPath-specific use cases

Slides:
20. Candidate workflows for pricing and licensing
21. Examples of high-value personal productivity skills
22. Examples of bad or weak skill candidates

Section 7: Demos and exercise

Slides:
23. Live demo walkthrough
24. Hands-on exercise
25. Next steps / skill starter checklist / Q&A

11. Required teaching content by section

Section 1: Why this matters

Make this concrete for UiPath pricing/licensing users.
Use examples like:
	•	summarizing packaging changes into internal talking points
	•	translating licensing policy text into a decision-tree draft
	•	converting raw notes into a pricing FAQ
	•	comparing offer constructs across versions
	•	generating a structured exception review template
	•	building a small analysis helper for SKU comparison or entitlement mapping
	•	creating a repeatable workflow for policy interpretation notes

Section 2: What coding agents are

Explain:
	•	normal prompting gives one-off outputs
	•	coding agents can inspect files, follow multi-step instructions, create artifacts, and use tools
	•	business users do not need to become developers to benefit
	•	the real unlock is not code generation itself; it is workflow externalization

Section 3: Skills mental models

Must include a clean conceptual diagram:
	•	User request
	•	Agent checks available skills
	•	Metadata helps decide relevance
	•	Chosen skill loads instructions
	•	Optional references/scripts/resources loaded only if needed
	•	Agent produces result

Include a clear statement that both Anthropic and OpenAI emphasize metadata-driven selection and progressive loading.  ￼

Section 4: Skills deep dive

Cover:
	•	what belongs in a skill description
	•	why trigger conditions matter
	•	why narrow scope is better
	•	why too many overlapping skills reduce recall/selection quality
	•	why testing should include “should trigger,” “should not trigger,” and “ambiguous” cases

These points are directly supported by Anthropic enterprise and best-practices guidance.  ￼

Section 5: Vibe coding

Teach a practical framework:

Good vibe-coding tasks
	•	spreadsheet cleanup helpers
	•	transformation scripts
	•	slide outline generators
	•	regex/text cleanup helpers
	•	policy comparison assistants
	•	FAQ generation pipelines
	•	repetitive documentation formatting
	•	simple calculators or mapping logic
	•	quick internal tooling prototypes

Bad vibe-coding tasks
	•	opaque systems where output cannot be validated
	•	compliance-sensitive logic without human review
	•	mission-critical automation with no test harness
	•	workflows with hidden side effects
	•	large fragile codebases without boundaries

Teach:
“Use vibe coding when you can inspect the artifact, run a test, or verify a sample.”

Section 6: UiPath-specific use cases

Must include at least 8 concrete example use cases for pricing/licensing teams.

Suggested examples:
	1.	Pricing memo formatter skill
Converts rough notes into a standard internal briefing structure.
	2.	Packaging change explainer skill
Takes old/new packaging text and produces a diff summary, implications, FAQ draft, and stakeholder summary.
	3.	License policy decision-tree skill
Converts licensing rules into a structured decision flow.
	4.	SKU comparison helper skill
Standardizes comparison tables and highlights meaningful deltas.
	5.	Exception triage skill
Takes a non-standard commercial scenario and drafts questions, assumptions, and recommended review path.
	6.	Commercial terminology normalizer skill
Rewrites inconsistent wording into approved internal terminology.
	7.	Pricing QA checklist skill
Reviews a draft proposal or internal note against a checklist.
	8.	Meeting-to-action-pack skill
Turns notes from pricing/licensing meetings into follow-ups, risks, owners, and unresolved questions.

For each example include:
	•	user problem
	•	likely inputs
	•	desired output
	•	whether instruction-only or script-backed
	•	why this is a good business-user skill

12. Required live demos

Include 2 live demos in the deck.

Demo 1: From repeated task to skill

Scenario:
A pricing user repeatedly converts packaging change notes into a standardized internal summary.

Demo flow:
	•	start with messy notes
	•	ask agent to do it ad hoc
	•	show acceptable but inconsistent result
	•	introduce a skill
	•	show the same task with better structure and repeatability
	•	explain what the skill added

Learning goal:
Attendees understand that the value of a skill is not “more intelligence,” but more reliable reuse of workflow knowledge.

Demo 2: Vibe coding a personal productivity helper

Scenario:
Build a lightweight helper for comparing two licensing/pricing constructs.

Demo flow:
	•	define a small use case
	•	ask the coding agent to generate a simple script or structured helper
	•	iterate on it conversationally
	•	test with sample inputs
	•	refine prompts and/or the skill
	•	show final output

Learning goal:
Attendees see that business users can co-create lightweight utilities without being full developers, provided the task is bounded and testable.

13. Required exercise

Include one hands-on exercise slide.

Exercise:
“Design your first skill”

Prompt participants to define:
	•	the repeated workflow
	•	the trigger phrase(s)
	•	the inputs
	•	the desired output
	•	the checklist for a good result
	•	whether it should be instruction-only or script-backed

Then provide a starter template:

---
name: your-skill-name
description: Explain what this skill does, when it should trigger, and when it should not trigger.
---

# Purpose
What this skill helps accomplish.

# When to use
Specific user requests or patterns.

# Inputs
What the user should provide.

# Workflow
Step-by-step process the agent should follow.

# Output
Required structure for the result.

# Quality checks
How to verify the output is good.

This template is aligned with the shared skill structure patterns across Claude and Codex.  ￼

14. Visual and content design requirements

The deck should:
	•	use clean diagrams, not walls of text
	•	have one core idea per slide
	•	use visual comparisons where useful
	•	include speaker notes for each slide
	•	include at least 3 framework slides with diagrams
	•	include at least 2 slides with example skill snippets
	•	include at least 1 maturity model slide

Required visual frameworks

Include these:
	1.	Prompt vs Skill vs Tool vs Automation
	2.	Skill lifecycle: identify -> design -> build -> test -> refine -> reuse
	3.	Vibe coding safety ladder
	4.	Good skill candidate vs bad skill candidate
	5.	Instruction-only vs script-backed skill decision matrix

15. Maturity model to include

Create a slide showing progression for business users:

Level 1: Prompt user
One-off prompting

Level 2: Structured prompt user
Uses repeatable prompt patterns and templates

Level 3: Skill user
Uses existing skills reliably

Level 4: Skill author
Creates and iterates personal skills

Level 5: Workflow designer
Builds repeatable agent-assisted workflows for broader team reuse

16. Key messages that must come through

The deck must clearly reinforce these takeaways:
	•	prompting is useful; skills make prompting reusable
	•	a skill is workflow packaging, not magic
	•	the best first skills are narrow, repeatable, and easy to verify
	•	vibe coding is strongest when the artifact is inspectable and the task is bounded
	•	business users can build meaningful personal productivity leverage without becoming engineers
	•	a good skill captures not just steps, but also judgment, constraints, and quality checks

17. Guardrails for the generated presentation

Avoid:
	•	overly developer-centric examples like CI/CD, database migrations, or backend deployments as primary examples
	•	generic consumer productivity examples unrelated to pricing/licensing
	•	vague AI hype language
	•	excessive tool-specific setup details
	•	security/governance deep dives beyond one slide
	•	comparisons that imply one vendor is categorically better

Prefer:
	•	practical examples
	•	structured frameworks
	•	workflow diagrams
	•	realistic business-user scenarios
	•	examples involving documents, spreadsheets, text transformation, policy interpretation, summarization, comparison, QA, and templated outputs

18. Slide production requirements for Codex

Generate:
	•	slide titles
	•	slide body content
	•	speaker notes
	•	suggested visuals per slide
	•	demo script notes
	•	exercise instructions
	•	appendix slides with references

The tone should be polished enough for internal enablement.
The content should be presentation-ready, not outline-only.

19. Appendix requirements

Include an appendix with:
	•	official references used
	•	glossary
	•	sample skill templates
	•	example evaluation checklist
	•	example prompt-to-skill conversion worksheet

20. Reference list to use

Use these as source material:
	•	Anthropic Agent Skills overview  ￼
	•	Anthropic quickstart  ￼
	•	Anthropic best practices  ￼
	•	Anthropic enterprise guide  ￼
	•	OpenAI Codex skills docs  ￼
	•	Anthropic PDF guide  ￼
	•	UiPath internal context on pricing/licensing relevance  ￼  ￼

21. Final prompt to hand to Codex

