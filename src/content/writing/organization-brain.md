---
title: "An organization's brain: the context every AI tool needs"
description: "Every AI tool is only as good as the context it gets. How we built a curated, LLM-maintained wiki that any AI workflow can plug into, inside a large company."
tags: [context-engineering, llm-wiki, knowledge-base, ai-agents, okf]
published: 2026-12-19
draft: false
---

## The short version

- Every AI-based operation is only as good as the context it gets: a coding agent writing a feature, an AI workflow reviewing a pull request, a product agent drafting a spec, or an on-call agent triaging an incident at 3 a.m.
- Most of that context already exists in a company. The expensive part is finding it, cleaning it and handing it over, again, for every task.
- We built a curated wiki that an LLM maintains from the company's raw sources, and that any AI tool can read through one small adapter. It stands on two public ideas: Karpathy's LLM wiki and Google's Open Knowledge Format.
- Building it for one person or a young startup is easy. Building it inside a large, living company, with many services, a shared monolith and many teams that each work their own way, is the real job, and most of this article is about that.

This is work I do with my team lead, Dani Shemesh, building AI infrastructure inside a large company. His series [Designing Agentic Development Workflows](https://fullgc.github.io/designing-agentic-development-workflows-part-1/) describes the workflows we built; this article is about the context they run on.

## Knowledge is valuable, context is expensive

AI coding agents are strong helpers. They are not yet teammates. A teammate knows which service owns a flow, why a field is typed the way it is, which vendor sits behind a fallback, and what the team decided last quarter. The agent knows none of this unless someone tells it.

So someone tells it, every time. Before a task can start, a person has to know what matters, find it, pull out the relevant parts, put them in order and paste them into the conversation. People pay the same tax when they join a team or touch a service they don't own.

The knowledge isn't missing. It sits in code, in repository docs, in team pages, in tickets and in people's heads. What's missing is the *context*: the right slice of that knowledge, assembled for the task in front of you. That makes context an execution dependency, not a documentation nice-to-have. A workflow that gets poor context produces confident, generic work, and no prompt fixes that.

<!-- visual: context-tax | The manual context tax: know what matters, find it, pull it, structure it, paste it, then start. Repeated for every task, next to 'build it once, reuse it everywhere'. -->

The idea we started from was simple: **build that context once, keep it, and let every person and every AI tool reuse it.**

One warning up front. A knowledge base is only as good as what you feed it. "We already have the sources" is the easy part. Building context people can trust is the hard part, and it's an engineering problem.

## Why a wiki, and not RAG

The usual answer to "give the model our knowledge" is retrieval-augmented generation (RAG): split the documents into chunks, embed them in a vector database, and retrieve the closest chunks for each question. We chose a different shape: a wiki of curated pages that an LLM writes and keeps up to date, stored as plain files in a git repository.

| | RAG | A curated wiki |
|---|---|---|
| **Infrastructure** | A vector database, an embedding service and a server to host | A git repository. No server, no hosting. |
| **Reasoning** | Over raw text chunks, again on every question | Once, when a source is ingested. Then the page is simply read. |
| **Evaluation** | Retrieval quality and answer quality, tested continuously | One AI step per change, reviewed once by a person |
| **Transparency** | Opaque vectors that only a machine can read | Plain pages that cite their sources |

<!-- visual: rag-vs-wiki | Side by side: RAG retrieves similar chunks from vectors on every question; the wiki starts at the right page and follows curated links. -->

Put shortly: RAG is a database you host and reason over; the wiki is a repository you read.

There's a second difference that matters more than infrastructure. A RAG system searches like a stranger: it finds the text that looks most similar to the question. A wiki works like a librarian: it starts from the right page and follows the links that a curator put there on purpose. That lets us spend our evaluation effort on the impact of the answers, not on tuning embeddings and chasing retrieval hallucinations.

RAG still has its place. Semantic search over the *curated* pages is a sensible later step, and we kept that door open. But the source of truth is the pages, not the vectors.

## Two foundations, and the knowledge compiler

We didn't invent the core idea. We combined two public ones and added what an organization needs.

### Karpathy's LLM wiki

In April 2026, Andrej Karpathy published a short "idea file" called [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f). His starting point is the weakness of the usual retrieval setup: the model "is rediscovering knowledge from scratch on every question".

His alternative has three layers:

- **Raw sources** that never change and stay the source of truth.
- **A wiki that the LLM owns**: interlinked Markdown pages that it writes and updates as new sources arrive.
- **A schema file**, such as a `CLAUDE.md` or `AGENTS.md`, that tells the agent the conventions.

The model does three jobs: it *ingests* a new source into every page it touches, *answers* questions from the pages, and *lints* the wiki for contradictions and gaps. The person chooses the sources and asks the questions; the model does the summarizing, cross-referencing and bookkeeping that people never keep up with. Karpathy's own analogy: Obsidian is the IDE, the LLM is the programmer, and the wiki is the codebase.

### Google's Open Knowledge Format

Two months later, Google Cloud published the [Open Knowledge Format (OKF)](https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing), which is now developed in [its own open repository](https://github.com/open-knowledge-format/open-knowledge-format). It answers a different problem: every tool keeps knowledge in its own model, so agents get context from fragmented, incompatible sources. In Google's words, OKF is "a format, not another service".

An OKF bundle is a folder of Markdown files. Each file is one concept, its path is its identity, and a small YAML header says what it is. The only required field is `type`; the rest (title, description, tags and so on) is optional, and a reader must accept types and fields it doesn't know. Pages link to each other with ordinary Markdown links, which turns a folder of files into a graph.

<!-- visual: two-foundations | Karpathy's three layers (raw sources, LLM-owned wiki, schema) and an OKF bundle (one file per concept, type in the header, links), merging into our design. -->

### What we took from each

Karpathy gives the **method**: raw sources in, an LLM-curated wiki out, kept current instead of re-derived. But the method alone gives no shared structure. With many authors, one idea ends up with two homes, say a "runbook" page and a "how to run" page, and the wiki slowly drifts.

OKF gives the **structure**: one idea, one page, one type, in a format any tool can read.

Neither covers an organization. A personal wiki has one curator and one way of writing. A company has many authors, many sources and competing truths. So on top of both we added:

- **Bundles by knowledge domain**, not by team or repository. Teams and repositories change; domains are more stable.
- **A fixed vocabulary of page types per bundle.** Every type maps to one of four core questions: *what is this?* (an entity, such as a service), *what does it mean?* (a concept or rule), *how do I do it?* (a guide), and *what happened or was decided?* (a reference record).
- **Provenance on every page.** Each page lists its sources, and says whether its content is documented in a source or inferred by the curator.
- **A curator that publishes only through review.** Nothing reaches the wiki without a person's yes.

### The knowledge compiler

We came to think of the whole system as a **knowledge compiler**. (The metaphor is ours, not Karpathy's. We also considered "refinery" and "librarian".) Raw material goes in. A clean, linked, checked artifact comes out. And as with a real compiler, most of the steps are deterministic.

That last point became our most important design rule: **code owns state, AI owns prose.** A command-line tool, with no AI in it, does everything that can be counted:

- It fingerprints every raw file and compares it with the fingerprint from the last time it was curated.
- It hands the AI a short work list (new, changed and deleted sources) instead of the whole inventory.
- It checks every page against the format, and draws the relation graph from the links in the pages.
- It decides when the wiki is complete. The AI never reports "done" by itself.

<!-- visual: knowledge-compiler | The compiler pipeline: raw sources, the deterministic tool (fingerprints, work list), the AI curator writes pages, checks, a review pull request, the wiki. Code steps and AI steps in different colors. -->

The AI does only what needs judgment: reading a source, deciding which page it belongs to, and writing or extending that page.

> [!IDEA]
> Code owns state, AI owns prose. If the code and the AI disagree about state, the code wins.

A curated page is a synthesis, not a copy. A raw note is one of several sources for a page, and each later source adds a sentence, updates a tag or adds a link. The curated pages are the *map*, short and connected. The raw files are the *territory*, long and complete, kept for the rare question the map can't answer.

## Gradual discovery: a tiny search, one page, one link

An agent never reads the whole wiki. It runs a tiny search, opens one page, and follows one link when it needs more. The rules we give it are simple:

- Read page headers freely, and page bodies sparingly.
- Follow links at most two hops away.
- Read raw sources rarely, and only through a page that cites them.
- When the budget runs out, stop and report what wasn't found.

Search itself has no AI in it. It ranks by keywords: a match in a page's title counts most, then its tags and description, then its body. That has a practical consequence: **a page's description and tags decide whether it's found.** Writing them well is part of the work.

<!-- visual: gradual-discovery | Animated: a tiny search returns a short list, the agent opens one page, then follows one link. Nothing else is read. -->

Because the agent reads a short list and then one page, the number of tokens per question stays roughly flat as the wiki grows. The search work does grow, because the search scans every page, and that's comfortable into the tens of thousands of pages. Past that, the path is known: a search index, a partial checkout, and optionally semantic search over the curated pages.

<!-- visual: tokens-flat | Chart: tokens per question stay flat as the wiki grows, while search work grows slowly. Illustrative shape, no internal numbers. -->

The relation graph is a side effect we didn't plan for and now rely on. Every link between pages becomes an edge, so the wiki draws its own map of the company: which services talk to which, who owns what, and which decisions shaped them.

<!-- visual: relation-graph | An interactive relation graph: every link between pages is an edge; click a node to see its page, tags and neighbors. -->

## Greenfield is easy; brownfield is the real job

If you're one person, or a ten-person startup, you can build this in a weekend. You have one way of writing, a handful of sources, and the knowledge base grows together with the company. You can set the standard on day one, and everyone follows it, because "everyone" is a few people.

A large company that already exists is a different problem. Ours has many services, a large shared monolith with many teams working in it, a set of microservices around it, and teams that each document (or don't) in their own way. Nobody waits for a knowledge project. Here are the hard problems we hit, and what we did about each.

<!-- visual: greenfield-vs-brownfield | Greenfield (one writer, one standard, a few sources) next to brownfield (many services, a shared monolith, many teams and sources), with the eight problems marked on the brownfield side. -->

### 1. One standard for many ways of working

A single documentation standard sounds right and fails in practice. When we measured every repository against the same bar, good platform documentation looked like a failure, simply because it was shaped differently from a product service.

So the standard became **one standard per family**. A product service needs a full base set of pages. A platform repository needs a published docs site. A module inside the monolith is judged by its overview. Each family gets a bar it can actually meet.

### 2. Meeting teams where they already write

You can't ask every service to move its docs into your wiki. So we didn't. Knowledge stays where its owners keep it (repository docs, team pages in the company wiki, published docs sites), and plain transports copy it into the wiki's raw layer on a schedule. The transports have no AI in them: they copy, open one pull request, and stop. Curation happens later, in one place.

### 3. Writing the first draft for them

Most services had thin docs, or none. Asking a busy team to "please write docs" is how documentation projects die. So **we write the first draft**: skills generate a baseline from the code itself, and we open it as a pull request in the team's repository. Anything the agent couldn't know, such as an owner, an intent or a business rule, is left as an explicit `TODO(team)` instead of a guess. The team's job shrinks from "write docs" to "review a PR and answer a few questions".

Honest gaps matter more than complete-looking pages.

> [!TRAP]
> An early version of these generated docs confidently described endpoints that didn't exist in the code. We fixed the generators, regenerated the pull requests, and added a check that compares documented endpoints with the real ones.

### 4. The monolith with many owners

A shared monolith doesn't belong to one team, so "the repository's docs" means nothing. We split its docs by **module folder**, one docs folder per module, with a registry that maps modules to owners. When code changes, the docs agent works out which module and which team a change belongs to from the module index, the diff and the ticket. It never asks the engineer.

### 5. Where knowledge lives

Every service needs one home in the wiki, and teams argue about it. We use one placement rule: **a page goes where a reader would look for it, not where its owning team sits.** Teams appear inside the domain bundles they work in, so a question like "which team owns this flow, and which services does it touch?" stays inside one connected graph.

### 6. Staying fresh at scale

A wiki that's out of date is worse than no wiki, because people trust it. And the more AI workflows read the wiki before they act, the more an outdated page costs: it no longer leads to just a wrong answer, but to a wrong plan.

The wiki itself stays current easily: transports copy whatever changed in the sources, and a scheduled curator run folds it in. The hard part is upstream, **keeping each service's own docs up to date with its code.** We see two ways to do it, and they make different trade-offs.

**Option A: docs change inside the pull request.** When an engineer changes code, a docs skill proposes the matching doc change in the same pull request, either run by the engineer or by a bot in CI. A person reviews code and docs together, and a CI check makes sure the docs step happened: first as a warning, later as a required check that blocks the merge.

- It gives two promises at once: **fresh**, because the docs change with the code, and **true**, because a person checks them where the change happens.
- But it depends on a step in every pull request. Our warning-only check taught us that a reminder alone doesn't change behavior: docs changes stayed the exception. Making it block merges works, but adds friction exactly where AI tooling is supposed to remove it.
- Every pull request now edits shared docs files, so parallel pull requests, by people or by agents, start to collide on them.
- And every change to *what* the docs capture becomes a rollout: a new skill version that every team has to run, in every repository.

**Option B: an autonomous docs pipeline.** A central process, outside any pull request, picks up what merged, runs the same docs skill on the change, checks the output with scripts, and publishes the updated docs to the store the wiki reads from.

- Nothing to run and nothing blocking for engineers. Every repository is covered, including the ones with no CI at all.
- Docs never sit inside a pull request, so parallel work never collides on them.
- The structure of the docs is controlled in one place. A change reaches every repository on the next run, and two structures can be A/B tested to see which gives better answers.
- The trade-off is review. No person approves generated docs before they're published, so the safeguards move elsewhere: scripted checks that block bad output, a regular digest of what changed for each team, an easy "this is wrong" path, and human-written pages (ownership, business rules) that stay in the repository and are never overwritten.

<!-- visual: freshness-options | Two loops side by side. A: code change, docs change in the same pull request, a CI check, a person reviews both, merge. B: merges flow into a central pipeline that updates, checks and publishes the docs, with no step in the pull request. Both end at the docs store, the transport and the curator. -->

We started with option A, and it's what got the first services documented. Option B is the direction we're evaluating now, starting with a small pilot, because it removes the manual step instead of enforcing it. The idea behind it travels well beyond docs: **keep a shared, derived artifact out of the pull request, and produce it centrally from what merged.** The same pattern fits changelogs, API catalogs and context files for agents.

### 7. Getting engineers to care

Engineers are the customers, and they're busy. What worked:

- **Show the payoff before asking for anything.** We demoed a product workflow that grounded a vague idea in the wiki, and a cross-service map that one question produced.
- **Lower the cost to almost zero.** The first draft arrives as a pull request.
- **Respect their repositories.** In repositories we don't own we only add, and never change what's there.
- **Make progress visible.** A short onboarding session per team, and one shared tracker.

### 8. Trust, and knowing whether it helps

Every claim on a page cites a file. A wrong page is fixed at its source, through a pull request, so the correction flows back into the wiki like any other change. Questions the wiki couldn't answer are logged outside the wiki as a to-do list of docs to write.

And we measure. Every query records whether the wiki was used and whether it found an answer, without storing the question text. A benchmark asks a fixed set of questions with known answers and grades each one as correct, partial, wrong or not found. We learned the hard way that checking behavior isn't enough: an answer can cite the wiki, stay inside it, and still be wrong. So the benchmark grades the facts in the answer. We claim impact only as far as the data reaches.

## The plug-and-play piece

All of this would be a nice internal wiki if people had to remember to open it. What made it a part of every AI workflow is a small adapter.

The adapter is one reusable skill. Any workflow, or any person, calls it with a question. It makes sure the wiki is present and up to date, loads the wiki's *own* instructions and query skill fresh after every sync, and returns an answer with cited pages plus a list of what it couldn't find. Because the adapter reads those instructions live, every improvement to how the wiki answers reaches every workflow without a plugin change. The adapter owns the sync and nothing else.

<!-- visual: adapter | Many workflows (product, code exploration, code review, on-call) calling one small adapter, which syncs and reads one wiki. -->

Three examples of what plugging it in changed:

- **Product work.** A product workflow takes a one-line idea and grounds it in the wiki before writing anything. It finds the right domain and the services involved, and drafts an epic and stories that name real services. It gives a strong starting base to shape into real tickets, not finished ones. With the wiki switched off, the output says so.
- **Exploring code before planning.** Before a coding agent plans a change, it reads what the wiki documents about the area: owners, flows, decisions. Planning starts from how the company works, not from a cold read of the code.
- **The cross-service map.** One question asked the wiki how one business flow moves through the system. The answer was a diagram spanning several services, message topics and outside providers, plus a list of what the wiki didn't know. Each gap is a doc to write next.

<!-- visual: cross-service-map | An illustrative cross-service map in a made-up online store: services, message topics and carriers, with the seams where problems tend to hide highlighted. -->

That last example taught us the most valuable thing the brain does. Each repository documents itself, and the wiki connects the dots. The interesting problems live at the seams between services, where no single team looks. They are the kind of thing no single repository shows: two services with different words for the same status, an identifier typed one way here and another way there, a fallback path nobody remembers. You only see those when the whole picture is in one place.

## What we learned

- **Check the code before you describe the design.** We once documented state fields that existed in the files but that no code used, and a later run wiped them.
- **Let scripts decide state.** Every time we let the AI decide whether something was done, it eventually got it wrong. Every time we moved a decision into code, the problem went away.
- **A warning is not a mechanism.** Reminders don't change behavior. Either enforce the step, or remove the need for it.
- **Generated docs must be checked like code.** Fluent text is not correct text.
- **Name things precisely.** "Workflow" meant three different things in our first deck: a CI job, an AI skill chain and a scheduled routine. Say which one you mean.
- **Small mistakes break the plumbing.** One service published its docs on pushes to `main` while its default branch was `master`, so its docs never arrived. Test the whole path, not just the parts.

## What's next

The brain is only half the story. The other half is what the tools do with it. [The next article](/writing/measured-not-guessed) looks at a code reviewer that reads this brain, so it reviews code like a teammate who knows how we build things, not like a generic tool that finds generic issues. It also covers how we measure whether a reviewer like that actually gets better.

If you're building something similar inside a company that already exists, I'd like to hear what your hardest brownfield problem was.
