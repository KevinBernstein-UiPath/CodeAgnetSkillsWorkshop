# Git And Revision Tracking

This file expands the Git and GitHub guidance that surfaced during deck development.

The current slide sequence no longer depends on a dedicated Git slide, but the topic remains important because skills are file-based operational artifacts. Once a team accepts that a skill is a real product, version control stops being optional.

## Why Git belongs in the skill conversation

A skill is made of files:

- `SKILL.md`
- references
- examples
- scripts
- assets
- optional metadata files

That immediately creates a question:

How do we know:

- who changed the skill
- what changed
- when it changed
- why it changed
- what version is approved
- how to review it and roll it back if needed

Git is the answer to that question at the file-history layer.

GitHub is the answer to that question at the team collaboration and review layer.

## Why this matters more for skills than for ordinary notes

A skill is not just background documentation.

It can shape:

- pricing recommendations
- seller-ready messaging
- competitive positioning
- approval guidance
- risk summaries

That means changes to a skill can change behavior, not just wording.

If the team edits `SKILL.md` or a policy reference without a traceable revision history, it loses the ability to answer basic governance questions:

- Which version was in use when this recommendation was produced?
- Did someone review this policy change?
- Was this threshold updated intentionally or accidentally?
- When did the trigger description widen?
- Which example was removed and why?

Version control solves these questions cleanly.

## Git fundamentals in plain language

For non-engineering or lightly technical audiences, Git can sound more intimidating than it is.

At the working level, Git is just a system for saving, comparing, reviewing, and restoring changes to a folder of files.

The core terms matter because they map directly onto how a skills library should be operated.

## Repository

A repository is the working folder plus its history.

For skills, a repository might contain:

- one skill
- a shared library of team skills
- a broader enablement or operations repo that contains skills alongside policy files and templates

If the team is serious about skills, a repository is usually the cleanest home because it gives every change a history.

## Working tree

The working tree is the current local state of the files on disk.

When someone edits:

- `SKILL.md`
- a pricing reference
- a churn example
- a validation script

they are changing the working tree.

## Staging area

Git has a staging area where you choose exactly which file changes should go into the next saved checkpoint.

This matters because it encourages logical grouping.

For example, these should often be separate commits:

- one commit for updated trigger description
- one commit for revised policy reference
- one commit for new examples
- one commit for a helper script fix

That makes later review and rollback much easier.

## Commit

A commit is a saved checkpoint in the repository's history.

Good commits make change history understandable.

For skills, strong commit messages often describe behavior change, not just file change.

Good examples:

- `tighten deal-support-brief trigger for approval-path requests`
- `update churn-risk references for q2 pricing migration policy`
- `add competitor example and validation case for competitive-analysis-brief`

Weak examples:

- `updates`
- `fix stuff`
- `final`

If commit messages are vague, revision history exists but is much less useful.

## Branch

A branch is a safe place to work on a change without disturbing the currently approved version.

This is one of the most useful concepts for skill governance.

A branch lets the team:

- experiment with a new trigger description
- update policy references
- test a different output structure
- rewrite examples
- add a validation script

without immediately affecting the main approved line of development.

## Merge

Merging is the act of bringing an approved branch back into the main branch.

For a governed skills library, merge should usually happen only after review.

## Remote

A remote is the shared hosted copy of the repository, often on GitHub.

This is what allows multiple people to collaborate on the same skills library rather than treating it as one person's local experiment.

## Pull request

A pull request is the review workflow around a proposed branch.

GitHub's documentation frames pull requests as a way to tell others about changes pushed to a branch and to discuss and review those changes before merging.

For skills, that is exactly the behavior you want.

The pull request becomes the place where the team can:

- inspect the diff
- challenge a trigger change
- review policy updates
- approve or reject a new example
- connect the change to a ticket, request, or approval decision

## Why GitHub matters in practice

Git gives history.

GitHub makes that history usable at team scale.

GitHub is especially useful for skill governance because it makes it easy to:

- see who changed what and when
- discuss the exact lines that changed
- require reviewers before merge
- tag approved versions
- compare versions visually
- connect changes to issues and work items
- revert mistakes with a visible audit trail

This is why GitHub is a natural fit for skills even when the skill content itself is business-oriented rather than code-oriented.

## The minimum Git vocabulary this team should know

The team does not need to become Git experts to use revision tracking effectively.

The most important concepts are:

- repository
- branch
- commit
- diff
- pull request
- review
- tag
- revert

If the team understands those eight ideas, it can already run a disciplined skill library.

## A simple Git workflow for skill updates

The most practical workflow is the same general model many software teams already use.

## Step 1: pull the latest approved version

Start from the latest shared state so you are not editing a stale copy.

Common commands:

```bash
git pull
git status
```

`git status` is especially useful because it tells you:

- which branch you are on
- whether files are modified
- whether there is anything staged

## Step 2: create a branch for the change

Use a branch so the work is isolated and reviewable.

Example:

```bash
git switch -c update-deal-support-trigger
```

For team work, the branch name should hint at the behavior change.

Examples:

- `update-churn-risk-references`
- `tighten-competitive-brief-output`
- `add-approval-threshold-example`

## Step 3: make the change locally

This may include:

- editing `SKILL.md`
- editing references
- updating examples
- adding a validation file

Useful commands while working:

```bash
git status
git diff
```

`git diff` is the easiest way to see exactly what changed before saving a checkpoint.

## Step 4: stage only the intended files

This is where Git becomes a revision-tracking tool rather than just a backup system.

Instead of staging everything blindly, stage only the logical change.

Example:

```bash
git add .agents/skills/deal-support-brief/SKILL.md
git add .agents/skills/deal-support-brief/references/approval-thresholds.md
```

This keeps commits focused.

## Step 5: commit with a useful message

Example:

```bash
git commit -m "tighten deal-support-brief approval-path guidance"
```

This should answer:

- what changed
- at the behavior level

not merely:

- which files changed

## Step 6: push the branch

Example:

```bash
git push -u origin update-deal-support-trigger
```

This publishes the proposed change to the shared remote.

## Step 7: open a pull request

This is where review should happen.

A good pull request description for a skill change should include:

- what behavior is changing
- why the change is needed
- what references were updated
- how the change was tested
- whether the output contract changed

This is more useful than a raw diff with no explanation.

## Step 8: review, revise, and merge

Reviewers should inspect:

- the behavior change
- the source references
- the trigger scope
- the test evidence

Once approved, merge into the main branch.

## How Git supports revision tracking specifically

The user asked about Git fundamentals and how Git supports revision tracking, so this deserves a direct explanation.

Revision tracking means being able to answer the history of a skill over time.

Git supports that in several ways.

## 1. It keeps a chronological history of commits

Use:

```bash
git log --oneline
```

This shows a readable history of saved checkpoints.

For a skill, that history can tell you:

- when triggers changed
- when policy references changed
- when examples were added
- when outputs were restructured

## 2. It shows exact file-level diffs

Use:

```bash
git diff
git diff main...HEAD
```

This lets the team inspect exactly what changed between two states.

For policy-backed skills, that is critical.

## 3. It makes rollback possible

If a bad change is merged, Git can reverse it without rewriting the entire history.

Example:

```bash
git revert <commit-sha>
```

For team governance, `git revert` is usually safer than history-rewriting commands because it preserves the audit trail.

## 4. It supports named approved versions

Git tags can mark important milestones.

Examples:

- `deal-support-brief-v1`
- `pricing-skill-pilot-approved`
- `q3-policy-refresh`

These make it easier to answer "which version was considered approved at that time?"

## 5. It makes comparison easy

You can compare:

- current version vs prior version
- branch vs main
- one tag vs another

That is especially useful when someone asks:

- what changed in the workflow?
- why did the output start looking different?

## What should be versioned

The highest-value artifacts to track in Git are:

- `SKILL.md`
- approved references
- scenario examples
- helper scripts
- validation inputs or test prompts
- lightweight assets or templates that define output structure

If the workflow depends on the file and the file affects behavior, it probably belongs in version control.

## What should usually not be versioned

Teams should be careful about storing:

- secrets
- tokens
- sensitive raw customer data
- temporary generated outputs with no governance value
- large noisy artifacts that do not improve review

If the skill needs access to sensitive systems or live data, that is usually a cue to use MCP or another governed access pattern rather than checking the data into Git.

## A practical GitHub review policy for skills

For production skills, a simple team policy could be:

- no direct edits to the main branch
- all behavior changes go through pull requests
- at least one reviewer for content changes
- domain owner review for policy-sensitive updates
- clear PR note on behavior impact
- tag approved pilot or production milestones

This is enough to create real discipline without making the process too heavy.

## Suggested repository structure for a skill library

There is more than one valid structure, but a clean pattern is:

```text
team-skills/
├── .agents/
│   └── skills/
│       ├── deal-support-brief/
│       ├── competitive-analysis-brief/
│       └── pricing-churn-risk-analyzer/
├── tests/
│   └── skill-scenarios/
└── docs/
    └── operating-model/
```

This separates:

- runtime skill artifacts
- validation or scenario material
- human-oriented operating docs

That separation matters because the local `skill-creator` guidance is right: the skill folder itself should stay lean.

## How Git and governance reinforce each other

Git is not a replacement for governance.

It is the infrastructure that makes governance enforceable.

Examples:

- ownership becomes real when reviews require the right people
- approved sources become real when source changes are visible in diffs
- review cadence becomes real when tags and history show when a skill last changed
- rollback becomes real when a bad change can be reverted safely

This is why the Git chapter belongs in the overall operating model even though it is not itself part of the runtime mechanics.

## A minimal command set the team can remember

For a non-engineering business team, these commands cover most day-to-day revision tracking needs:

```bash
git status
git diff
git switch -c <branch-name>
git add <file>
git commit -m "<message>"
git push -u origin <branch-name>
git log --oneline
git revert <commit-sha>
```

The team does not need to master every Git command to operate a skill library well.

It mainly needs to build good habits around:

- small changes
- focused commits
- branch-based review
- pull requests
- visible approvals

## Practical summary

Git is the revision history.
GitHub is the collaborative review layer.

Together they let the team treat skills as governed operational assets rather than invisible prompt fragments.

If a skill matters enough to shape recommendations or field guidance, it matters enough to:

- version
- review
- compare
- tag
- revert

That is the practical role of Git in the skill operating model.

## Sources

Primary sources:

- [Pro Git: Getting a Git Repository](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository)
- [Pro Git: Recording Changes to the Repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
- [Pro Git: Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [About GitHub and Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)
- [Hello World](https://docs.github.com/en/get-started/quickstart/hello-world)
- [About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests?platform=linux)
- [About pull request reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
