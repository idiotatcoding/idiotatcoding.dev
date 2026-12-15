---
title: "Astro Middleware: Put Request-Wide Logic in One Predictable Place"
description: "Use Astro middleware and locals for request context, response headers, logging, and shared server-side behavior."
pubDate: 2026-12-15
draft: false
tags: [Astro, Middleware, Server Rendering]
---

When several routes need the same request-level behavior, copy-pasting it into each page creates drift. Authentication checks, request IDs, response headers, and timing logs belong in a shared layer when they truly apply across routes.

Astro middleware provides that layer.

## Create the request hook

A middleware file exports an onRequest function. It receives a context and a next function that continues the rendering pipeline.

```ts
import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();

  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
});
```

This is a simple response-header example. Middleware can also inspect the request, redirect, or populate request-specific context before continuing.

## Use locals for request-scoped data

Astro.locals is a place to share data with pages and endpoints during the current request. For example, middleware can attach a request ID or a verified user object after authentication.

Do not use locals as a global cache. It is request-scoped context, not persistent storage. Do not attach raw secrets or objects that the rendering layer does not need.

## Keep authentication decisions server-side

If a route requires a signed-in visitor, validate the session on the server and make the result available to downstream code. A client-side flag or hidden navigation item is not access control.

Also remember that middleware may run during build-time rendering for prerendered pages. Code that assumes a real visitor request, cookie, or request-specific identity must be designed for the actual rendering mode.

## Know when middleware runs

Middleware participates in Astro's request and rendering lifecycle. Static pages are rendered during the build; on-demand routes execute when requested. If the project customizes Astro's request pipeline, the custom entry point determines how and when middleware is invoked.

This distinction matters when moving an application between static hosting and an adapter-backed server runtime.

## Keep middleware small

A global hook runs broadly. Avoid putting slow network calls, large database queries, or page-specific logic into every request. Apply route-specific behavior close to the route unless it is genuinely shared.

For observability, a request ID can connect application logs across layers. Be careful not to log cookies, authorization headers, or sensitive query parameters.

## Test the boundary

Check normal requests, redirects, missing cookies, invalid sessions, exceptions, and prerendered pages. Confirm that headers are present where expected and that private data never leaks into static output.

Middleware is most valuable when it removes duplicated request logic without becoming a hidden application framework. Keep the contract small, document what locals contains, and make the request lifecycle easy to follow.

*One shared hook is useful. A mystery hook is not.*
