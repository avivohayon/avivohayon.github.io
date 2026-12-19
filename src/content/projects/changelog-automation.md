---
title: "Changelog automation with n8n and AI agents"
description: "An n8n workflow where AI agents read Git diffs and post short, readable change summaries to Slack, so teams in big projects stay in sync."
tags: [automation, ai-agents, n8n]
published: 2026-02-06
draft: false
repo: "https://github.com/avivohayon/N8N---Change-Log-automation"
stack: [n8n, Python, GitLab API, Slack, Docker]
---

## The problem

When several teams share one backend, the changes that matter most are the easiest to miss: a new API field, a changed schema, a migration. Teams find out late, or in a sync meeting whose only agenda is "what changed".

## What it does

When a merge request lands in a shared environment, the workflow reads its diff and posts a short, organized summary to the right Slack channel. It picks out what other teams care about, such as API endpoints, schemas, models and migrations, so people see what shipped without reading raw diffs.

## How it works

1. A Git webhook fires when a merge request is merged.
2. n8n checks the target branch and routes the event.
3. It fetches the merge request's changes from the Git API.
4. A Python step parses the diffs and groups the changes.
5. AI agents turn the groups into a readable summary, posted to Slack.

## What I learned

Most of the value is in choosing what *not* to post. A summary that lists everything gets muted; one that names the three changes another team depends on gets read.
