---
title: "URL metadata scraper"
description: "A web app that takes a list of URLs and scrapes each page's title, description and image, with a Node.js server and a React TypeScript client."
tags: [web-app, nodejs, react]
published: 2024-08-21
draft: false
repo: "https://github.com/avivohayon/Urls-Scraper-WebApp-Nodejs-React"
stack: [Node.js, Express, React, TypeScript, Cheerio, Jest]
---

## What it does

Paste a list of URLs and get a card for each one: its title, description and image, pulled from the page's metadata.

## How it works

- **Backend:** a Node.js and Express endpoint takes the list, fetches each page, and parses its metadata with Cheerio. It is rate-limited, so a long list can't overload it.
- **Frontend:** a React and TypeScript client with a simple input form and a card per result.
- **Errors are part of the design:** invalid URLs and pages without metadata get a clear message instead of a broken card.
- **Tests:** Jest unit tests on both sides, covering successful fetches and failure cases.

## What I learned

A small app is a good place to practise the things that matter at scale: rate limits, clear error handling and tests written from the start.
