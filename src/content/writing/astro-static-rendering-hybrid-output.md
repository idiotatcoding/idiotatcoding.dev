---
title: "Astro Rendering Modes: Static, On-Demand, and the Useful Middle"
description: "Choose Astro prerendering and server rendering based on freshness, personalization, infrastructure, and the actual needs of each route."
pubDate: 2026-12-15
draft: false
tags: [Astro, Rendering, Web Architecture]
---

One of Astro's most useful architectural decisions is that a site does not have to render every route in the same way. A blog article may be best generated at build time. A private dashboard may need request-time data. A mostly static page may contain one dynamic region.

The right rendering mode follows the data and interaction requirements, not a framework trend.

## Static rendering

Static routes are generated during the build and served as files. This is a strong default for editorial pages, documentation, landing pages, and content that changes when the repository or content source changes.

Benefits include simple hosting, predictable output, low request-time compute, and straightforward caching. The trade-off is that content changes generally require a new build and deployment.

## On-demand rendering

Server-rendered routes execute when requested. This is useful when the response depends on a visitor, request headers, cookies, frequently changing data, or server-only operations.

On-demand rendering requires a compatible adapter and deployment environment. It also introduces operational concerns such as latency, error handling, caching, and platform limits. Do not enable server output for a whole site just because one route needs request-time data.

## Make the decision per route

Astro supports a hybrid approach: choose a server output mode and prerender routes that can be generated ahead of time. A route can opt out of prerendering when it needs to execute on demand, while content pages remain static.

The configuration should reflect the deployment target. A static Cloudflare Workers Static Assets site has different capabilities from an Astro application deployed with a server adapter. Verify the adapter and runtime before relying on request-time APIs.

## Dynamic data does not always mean SSR

Ask how fresh the data needs to be. If a release note changes a few times a day, rebuilding the static site may be simpler and more reliable than introducing a live endpoint. If a page shows a visitor-specific account balance, static HTML is not appropriate for that private value.

Consider a spectrum:

- Build-time data for content that changes with deployments.
- Cached server data for shared information that changes periodically.
- Request-specific data for personalized or private responses.
- Client-side fetching for interactions that can load after the document is useful.

## Keep secrets on the server

API keys and privileged credentials must never be embedded in client-side JavaScript or public environment variables. A server-rendered route or server endpoint can call a protected service and return only the data the browser is allowed to see.

Static builds also need care: any value embedded into generated HTML or bundled assets is public, even if it originally came from a build environment variable.

## A practical route review

For each route, write down its data source, freshness requirement, personalization needs, cacheability, and deployment runtime. Then choose the least complex rendering mode that satisfies those requirements.

Astro's flexibility is valuable because it lets a small site remain static until it has a concrete reason not to be. Start with files and generated HTML. Add a server only where the product needs one.

*Do not rent a server for a page that is already a document.*
