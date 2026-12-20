---
title: "Measured, not guessed: teaching an AI code reviewer"
description: "How we measure an AI code reviewer and improve it on purpose: a public benchmark, an LLM judge, a locked holdout, and an optimizer that only proposes."
tags: [code-review, evaluation, llm-as-judge, ai-agents, benchmarks]
published: 2026-12-19
draft: false
---

## The short version

- An AI code reviewer is easy to build and hard to trust. Every change to its prompts feels like an improvement, and most of those feelings are wrong.
- We stopped guessing. We score the reviewer on a public benchmark with known bugs, using an LLM as the judge, and we keep a locked holdout set that we never tune on.
- The workflow records signals about its own decisions on purpose. Scripts and a model turn those signals into labeled clues, and a separate optimizer agent turns the clues into a few concrete proposals. It only proposes: a rule written in advance, and a person, decide what stays.
- We keep only winners: a change ships when it helps on the data we tuned on *and* holds on the data we never saw, without breaking a floor or the budget.
- The reviewer reads the company's knowledge base, the [organization's brain](/writing/organization-brain), so it can review like a teammate who knows how we build things.

This is work I do with my team lead, Dani Shemesh, inside a large company. His series [Designing Agentic Development Workflows](https://fullgc.github.io/designing-agentic-development-workflows-part-1/) explains how these workflows are built. This article is about the part that comes after: knowing whether one of them is any good, and making it better on purpose.

## The reviewer in one picture

The reviewer is one workflow in a family of AI development workflows. Its job is narrow: read a change, and produce a short list of verified, cited findings that a person approves before anything is posted. It's advisory by design. It never edits code, never merges and never blocks a merge. It adds to human review and the security tools a team already runs; it never replaces them.

A run goes through a fixed chain:

1. **Package.** A script takes a deterministic snapshot of the change, so every later step reads the same diff.
2. **Scope.** It measures the blast radius: how big the change is, and whether it touches risky surfaces such as authentication, money or a public API.
3. **Context.** The repository's own rules are always gathered. When the scope says the change is risky, this step also asks the company wiki, through the same small [wiki adapter](/writing/organization-brain#the-plug-and-play-piece) every other workflow uses, what is documented about the code being touched: the rules, and who owns the services it reaches. A narrow change never pays for that lookup.
4. **Lanes.** Several reviewers run in parallel, each in a fresh context that never saw the code being written, and each with one job:
   - **standards:** the repository's conventions and code quality,
   - **spec:** whether the change does what the ticket asked,
   - **correctness:** logic bugs, error handling, edge cases,
   - **tests:** defects the tests would miss,
   - **security:** authentication, secrets and unsafe input.
5. **Synthesis.** Findings are merged, deduplicated and ranked into one list.
6. **Verify.** One adversarial critic re-checks every finding against the diff and its evidence, marks it confirmed or plausible, and drops speculation. No finding survives without evidence.
7. **Human gate.** A person reads the review, drops or edits findings, and approves. Only then does anything reach the pull request.

<!-- visual: review-chain | The review chain as a pipeline: package, scope, context, five parallel lanes, synthesis, verify, human gate, posted comments. Deterministic steps and AI steps in different colors. -->

By default the reviewer runs at a **light** depth: at most eight findings, no nitpicks, and nothing serious is ever cut. A deeper mode adds a fix-writing step and more room. Light became the default because, on a real pull request, it was clearly faster and cheaper and found the same serious problems.

## A teammate, not a generic tool

A generic reviewer finds generic issues: a missing null check, a long function. A teammate also knows that *this* service must never call *that* one directly, that a field is typed a certain way for a reason, and which rule the team agreed on last quarter.

That knowledge comes from two places:

- **The repository's own rules.** The lanes read the repository's agent instructions and any review rules a team adds in a small folder, with no change to the reviewer.
- **The organization's brain.** On bigger or riskier changes, the context step asks the company's [curated wiki](/writing/organization-brain) for the documented rules that apply to the code being touched, each with a citation and an owner. Those pages go to the spec lane only. The other lanes judge from the code, because a reviewer handed a document starts citing paperwork instead of defects.

Findings that come from the wiki are handled carefully:

- They're marked as coming from documentation, and capped at medium severity.
- Each one quotes the rule and links the page it came from.
- **The code outranks the page.** A wiki page may be older than the code, so a finding says so instead of insisting.
- Every disagreement between the code and a page is logged as a gap for the wiki's curators. The reviewer improves the brain while it uses it.
- **The wiki can't break a review.** If it can't be reached, the review runs exactly as it would have without it.

There's an honest limit here. On a public benchmark there's no ticket and no company wiki, so the spec lane has nothing to check against and the standards lane falls back to general code smells. Whatever we score there is a lower bound on how the reviewer does at home.

## What "good" means

You can't improve what you can't score. So the first job was to define a score that we trust more than our own impressions.

**The benchmark.** We use Martian's open [Code Review Bench](https://github.com/withmartian/code-review-benchmark). Its offline set has 50 real pull requests from five open-source projects (Sentry, Grafana, Cal.com, Discourse and Keycloak), with human-curated "golden comments": the real bugs a good reviewer should find, each tagged with a severity and a category. It's public, it's in five languages, and other review tools are measured on it, so a number from it means something outside our walls.

**The judge.** Matching a review comment to a known bug isn't a string comparison. Two people describe the same bug in different words. So an LLM acts as the judge: for each golden comment and each of our comments, it decides whether they describe the same underlying issue. From that we count:

- **true positives:** our comments that match a known bug,
- **false positives:** our comments that match nothing,
- **misses:** known bugs we never mentioned.

**The metrics.** *Precision* is the share of our comments that point at a real, known bug. *Recall* is the share of known bugs we found. We track a main score called F2, which weighs recall twice as much as precision, and we always report precision, recall, F1 and F2 together. A single number hides trade-offs.

We also set a **precision floor**, because F2 alone rewards commenting more. In real life, a wrong comment costs more trust than a missed one. Engineers stop reading a reviewer that cries wolf.

Two rules keep the measurement honest:

- **Judge what would really be posted.** The comments the judge reads are rendered by the same code that posts them on a real pull request.
- **Review the change, not the outcome.** Each benchmark pull request is reviewed at its own base and head commits, never against the merged code or the live discussion, where the answer might leak in.

<!-- visual: precision-recall | An explainer: known bugs and our comments as two overlapping sets; precision and recall shown as the two ways to look at the overlap, with F2 leaning toward recall. -->

## Dev and holdout: a set you never tune on

Any system you tune long enough on the same examples starts to memorize them. Its score climbs, and it hasn't learned anything that transfers. The classic defence from machine learning works here too: split the examples in two.

- **Dev** is where we look. We read every miss and every wrong comment, and we design changes against it.
- **Holdout** is locked. Nobody opens its findings, its matches or its misses while designing a change. It's scored only for a change that has already passed dev, to answer one question: does this win hold on pull requests we never studied?

Two details made this work in practice.

**A holdout has a budget.** Every time you score the holdout, you learn a little about it, and that knowledge creeps into your next idea. So we count the checks. After about ten keep-or-reject decisions, the holdout joins dev and we build a fresh one. Reshuffling the same examples doesn't count as fresh.

**The bar is set before the results.** Each split gets a target, a gain we want to reach, and a floor, a level we must never drop below. Both are written down before the next experiment runs, so nobody moves the bar after seeing the results. On the one occasion we changed a rule after an experiment, we wrote that down too.

<!-- visual: dev-holdout | Two curves over experiments: the dev score keeps climbing while the holdout score flattens; the gap between them is overfitting. The HoldOut idea in one picture. -->

## Signals by design

Most AI workflows leave behind a final answer and nothing else. When the answer is wrong, you can't tell where it went wrong. So we designed the reviewer to explain itself.

An evaluation flag, off by default, makes the reviewer record what it did at every decision point. It records, but it must never change the review: everything that exists only for optimization goes behind this flag, and a check proves that the recorded files exist at the end of the run. With it on, a run leaves:

- **the exact settings** it ran with, so any result can be reproduced,
- **a synthesis trail:** every lane finding, and whether it was kept, merged or dropped, with the reason,
- **snapshots before the filter and before the verify pass**, so a new filter or verifier can be replayed on old runs without running the whole review again,
- **the verifier's notes** on every finding,
- **a ledger of each finding's life**, written by scripts at zero model cost,
- **timing, cost and token counts**, and the exact version and fingerprint of the reviewer.

The design choice that mattered most was to trace *findings*, not every thought of every lane. The story of each finding is enough to diagnose almost every problem, and it costs far less.

## From signals to clues

Raw traces are too much to read. The next step turns them into a small number of labeled clues, on dev only.

First, scripts do the counting:

- **Align:** which of our findings matched which known bug.
- **Attribute:** for each miss, whether no lane ever found it, or a lane found it and a later step lost it (the filter or the verifier).
- **Slice:** hit rates by lane, by confidence, by verdict, and by how many lanes agreed.

Then a model helps with the part that needs judgment. It puts every mistake into one of **two label buckets**, each answering one question:

- **Misses: why did we miss a real issue?** Labels such as *logic bug*, *API contract*, *error handling*, *concurrency* or *docs mismatch*. They tell us which lane's reasoning to improve.
- **Wrong comments: why was a comment wrong?** Labels such as *duplicate*, *true but unimportant*, *readability nit*, *not a bug*, *only asks for a test* or *not in the answer key*. They tell us which step lets noise through.

> [!IDEA]
> Every label points at the step that can fix it. A pile of mistakes becomes a short list of jobs: *logic bug* goes to the correctness lane, *only asks for a test* to the tests lane, *duplicate* to the synthesis step.

The labels are counted after every round, and a person reviews them before anyone acts on them.

Three choices kept the clues honest:

- **A label for "real, but not in the answer key".** Some of our "wrong" comments were real bugs that the golden set simply didn't list. Without that label, an optimizer would happily learn to stop finding them.
- **Matching by meaning, not by words.** Our first matcher compared word overlap and produced confident, wrong labels. A model that compares meaning fixed it.
- **Stories over counts.** The clearest clue we found came from reading one finding's story: the tests lane had found a real crash and written it up as "this isn't tested". A count shows a lane with low precision. Only the story shows *why*.

Clue reports are dated, committed records. They're never deleted, only marked with what happened next.

<!-- visual: signals-to-clues | A funnel: raw run traces, then script counts (align, attribute, slice), then model labels reviewed by a person, then a short list of clues, each pointing at the step it would fix. -->

## From clues to proposals

> [!IDEA]
> The rule at the center of the whole method: **whoever proposes never judges.**

The proposer is a separate optimizer agent with a narrow window:

- **What it can read:** the current prompts, the tunable settings, the dev clues, and the full history of past experiments with their notes, so it doesn't repeat an idea that already failed.
- **What it can't do:** run commands, edit files, browse, see the holdout, or touch the rule that decides what stays.
- **What it returns:** three to five ranked, testable hypotheses in a fixed format that a script checks. Each names the exact change, its expected effect, its cost and its risk. Not a plan, not a patch.

We tune at two levels. Prompt changes are proposed by the optimizer and tested with full runs, bundled into one run and split in halves only if the bundle fails. Filter settings, such as confidence cutoffs, are tuned by a search script and tested by cheap replays of saved reviews.

In the first round, two of the optimizer's proposals were bundled and kept. One taught the tests lane to report the defect itself, with an input and its wrong result, instead of "this needs a test". The other taught the correctness lane to trace, in every touched function, what it returns, which branches can actually run, and whether a value is a stale copy. Wrong comments dropped sharply on both splits, and the gain was even larger on the holdout than on dev. That's what a real improvement looks like.

<!-- visual: optimizer-loop | The loop: run on dev, signals, clues, optimizer proposals, decision rule, holdout check, a person approves, the next version. The optimizer's read-only window drawn as a fence. -->

## Keeping only winners

Every proposal meets the same written decision rule, fixed before the first experiment and changed only by a person, between experiments. A change is kept only if:

1. it's a real gain on dev, beyond the noise,
2. it holds on the holdout,
3. it keeps recall and precision above their floors,
4. it adds at most a small, fixed share to the cost of a review,
5. and it's general: no pull request, repository, file name or golden-comment wording in a prompt. A person checks this one.

Each experiment ends with a verdict, *kept*, *rejected: luck*, *rejected: overfit*, *rejected: cost* or *rejected: other*, and a one-line note in the form "result, cause, lesson or next idea". The log is the memory the optimizer reads next time.

> [!TRAP]
> Our best lesson came from a rejection. A simple confidence cutoff, hiding every finding the reviewer was less sure about, gave a big jump on dev. On the holdout it did almost nothing, and it threw away real bugs along the way. Without a locked holdout we would have shipped it and celebrated.

Cost is part of the rule, not an afterthought:

- **Replays before runs.** Re-judging saved reviews after a filter change costs a fraction of a full run. Replaying the verifier costs a little more. A full run over a split is the expensive step, and it needs a person's yes each time.
- **A spending cap per phase**, and a stop when the cap is reached, a floor breaks, or two candidates in a row change nothing.
- **Pinned versions.** We never mix judge models in one comparison, and each reviewer version gets its own fingerprint, so a run can't quietly resume on changed code.

## What we learned

- **A win on dev can vanish on the holdout.** Treat every dev gain as a hypothesis until the holdout agrees.
- **Free estimates aren't scores.** Cheap heuristics disagreed with the judge in both directions. Use them only to choose what to test.
- **Finding more beats filtering better.** Most of our misses were never written by any lane. No filter can rescue a bug nobody mentioned.
- **The judge has blind spots too.** It sometimes missed bugs we did post, and it can't reward real security findings that the answer key doesn't list. Know your judge's limits.
- **Silent failures look like clean reviews.** A run that hit a quota limit was recorded as "no findings". Now it has its own status.
- **Small format bugs become big score bugs.** Confidence values in three different formats were read as zero. A normalizer and a validator fixed it.
- **A model without tools may pretend to use one.** Tell it plainly which tools exist, and check its answer with a script.
- **Never drop a hard question** from the golden set because the system fails it. That's the question the set is for.

## What's next

- **Our own answer key.** Real review comments from our own pull requests will become a golden set, and real pull requests will become the holdout. That's where the brain finally shows up in the score.
- **With and without the brain.** The same pull requests, replayed with the wiki on and off, to measure what organizational context is worth to a reviewer. That deserves its own article.
- **The person's edits as a signal.** Every finding a person drops or downgrades at the gate is a free label. The next step is to feed those into the clues.
- **The right target.** Whether F2 is the right main score for a reviewer people have to trust, or a score that leans toward precision, is still an open question for us.

If you measure an AI workflow in your own company, I'd like to hear how you keep your holdout honest.
