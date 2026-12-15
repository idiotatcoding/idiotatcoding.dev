---
title: "Astro 7 Request Pipeline: Advanced Routing and Route Caching"
description: "Explore Astro 7's fetch entry point and route caching, and learn when a static-first site should use these server capabilities."
pubDate: 2026-12-15
draft: false
tags: [Astro, Astro 7, Caching, Cloudflare]
---

Astro began with a straightforward model: file-based routes render pages, and an adapter connects server-rendered routes to a deployment platform. As applications add middleware, actions, sessions, redirects, and caching, the order in which requests pass through the system becomes important.

Astro 7 introduces a more explicit way to compose that request pipeline.

## The fetch entry point

A project can add src/fetch.ts to take control of how requests enter the application. The entry point uses the standard Fetch API shape and can compose Astro's pipeline with other handlers.

This is useful when a project needs precise ordering: for example, authentication before actions, request logging around page rendering, or a non-Astro handler for a specific API prefix.

Do not add a custom entry point merely because it exists. The built-in pipeline remains the simpler default when the application does not need custom composition.

## Compose only the behavior you need

Astro exposes helpers for composing pieces such as actions, middleware, pages, and internationalization. The important architectural decision is the order in which they run.

A custom pipeline becomes application infrastructure. Document its order, test error paths, and make sure a request cannot bypass security checks by reaching a handler through an unexpected route.

## Route caching

Astro 7 makes route caching a stable, platform-agnostic API. A cache provider is configured once, then routes can set cache directives such as max age, stale-while-revalidate, and tags.

```ts
import { defineConfig, memoryCache } from "astro/config";

export default defineConfig({
  cache: {
    provider: memoryCache(),
  },
});
```

A route can then express how long a response should be considered fresh and how long stale content may be served while it is refreshed. Tag-based invalidation is useful when a content update should expire a group of related routes.

## Caching is a correctness decision

Before caching a response, decide whether it varies by visitor, authentication, cookies, locale, or request headers. A shared cache must never serve private content to another visitor.

Set cache policy based on the data's freshness requirements. A public blog archive may tolerate a short stale window; an account page should not be treated like shared editorial content.

## Match the provider to the deployment

The built-in memory provider is useful for getting started, but memory is not automatically a durable or shared cache across multiple instances. Production deployments may need a provider suited to the hosting platform and its invalidation model.

For a static-only site, route caching may not be relevant at all. Build-time output served as static assets already has a different caching lifecycle. Do not introduce server infrastructure to solve a problem that a rebuild and deployment handles cleanly.

## Test cache behavior, not just response speed

Test fresh responses, stale responses, invalidation by tag and path, provider failure, and variation by request context. Verify cache headers and confirm that private responses are not shared.

Astro 7 gives developers more control over the request lifecycle. That control is valuable when an application needs it, and unnecessary complexity when it does not.

*More control is useful. More moving parts need a reason.*
