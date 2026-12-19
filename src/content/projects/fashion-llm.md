---
title: "FashionLLM"
description: "An AI-based fashion API that generates custom fashion designs from a description, built as an experiment in serving generative models."
tags: [ai, api, generative-ai]
published: 2026-01-24
draft: false
repo: "https://github.com/avivohayon/FashionLLM"
stack: [Python, FastAPI, React, TypeScript, MongoDB, MySQL, Redis]
video: "3DNh55BdifY"
---

## The idea

Dress like someone you admire. Pick a well-known person, and FashionLLM suggests clothing items that match their style, drawn from real online stores.

## What I built

A full-stack application:

- **An AI layer** that turns a persona into style recommendations.
- **Scrapers** that collect clothing items from fashion stores, so suggestions point at things you can actually buy.
- **A FastAPI backend** with MongoDB for the scraped catalog, MySQL for users, and Redis caching to keep responses fast.
- **A React and TypeScript frontend** with user profiles and saved looks.

## What I learned

Serving a generative model is the easy part. The work is in the data around it: keeping a scraped catalog clean and fresh, and caching so a slow model call doesn't make the whole app feel slow.
