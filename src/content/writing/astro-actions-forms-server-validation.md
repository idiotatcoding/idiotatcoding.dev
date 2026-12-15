---
title: "Astro Actions: Type-Safe Server Operations for Real Forms"
description: "Learn where Astro Actions fit, how to validate input, handle results, and keep trust boundaries on the server."
pubDate: 2026-12-15
draft: false
tags: [Astro, Actions, Forms, TypeScript]
---

A form is not complete when the browser accepts its input. The application still needs to validate the request, perform an operation, and report a useful result. Astro Actions provide a structured way to define server-side functions and call them from pages or components with typed input and output.

They are useful when a site needs an actual server operation, not merely a static form that sends nowhere.

## Define an action with a schema

Actions are defined in the project's actions configuration. A schema validates untrusted input before the handler receives it.

```ts
import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  contact: defineAction({
    accept: "form",
    input: z.object({
      email: z.string().email(),
      message: z.string().min(10).max(2000),
    }),
    handler: async (input) => {
      // Call a trusted server-side service here.
      return { accepted: true };
    },
  }),
};
```

Use the exact configuration location and syntax supported by the Astro version installed in the project. The example illustrates the shape of the boundary. Never treat browser-side validation as a substitute for server validation.

## Call the action and handle both outcomes

The caller should make success and failure visible. Preserve the user's input when an operation fails, avoid exposing internal exception details, and provide a clear retry path when retrying is safe.

A successful response is not proof that an external email, payment, or database operation is reliable unless the handler checks that operation's actual result.

## Treat every request as untrusted

A schema can validate shape and basic constraints, but it does not establish authorization. Check whether the current visitor is allowed to perform the requested operation. Apply rate limits and abuse controls to public endpoints. Avoid trusting user IDs, prices, roles, or ownership claims supplied by the browser.

For operations with side effects, consider idempotency. A visitor may double-click submit, refresh, or retry after a network timeout. The server should not accidentally create duplicate orders or send duplicate messages.

## Keep secrets and integrations server-side

The browser should receive only the information it needs. Keep SMTP credentials, API tokens, database credentials, and private service URLs on the server. Return a small, intentional result instead of forwarding an upstream response wholesale.

## When an action is the wrong tool

A static contact link may be enough for a personal site. A plain HTML form posting to an existing endpoint may be the better fit if another service owns the workflow. Actions are not a reason to introduce server rendering into a site that otherwise needs only static files.

## Review the complete flow

Test valid input, malformed input, missing fields, oversized values, unauthorized requests, network failures, repeated submissions, and service outages. Check that the interface announces the result and that logs do not contain secrets or unnecessary personal data.

Astro Actions can make server operations feel like part of the typed application. The security model still comes from server-side validation, authorization, and careful handling of side effects.

*Typed input is useful. Trusted input is something else.*
