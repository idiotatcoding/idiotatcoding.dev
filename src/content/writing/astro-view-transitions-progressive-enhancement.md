---
title: "Astro View Transitions: Motion Without Losing the Web"
description: "Add page transitions progressively, understand ClientRouter trade-offs, and preserve accessibility and script behavior."
pubDate: 2026-12-15
draft: false
tags: [Astro, View Transitions, Accessibility]
---

Page transitions can make navigation feel continuous, but they are not the reason a website exists. Content must remain accessible, links must work, and navigation must still make sense when animation is disabled or unsupported.

Astro supports browser view transitions and provides a router component for enhanced client-side navigation. The choice should be deliberate.

## Start with the browser's navigation model

A traditional multi-page site loads a new document when a visitor follows a link. Cross-document View Transitions can animate between documents in supporting browsers without requiring the site to become a single-page application.

Astro's ClientRouter offers additional client-side navigation behavior, including lifecycle events and persistent elements. That can be useful, but it changes how scripts and page state behave.

## Opt in only when the benefit is real

A small editorial site may not need animated navigation at all. If transitions improve continuity between related pages, begin with a restrained effect and test it on real content.

Avoid making essential information depend on an animation. A transition should decorate a successful navigation, not hide a loading problem.

## Understand script lifecycle changes

With client-side routing, the document may be updated without a full browser reload. Code that assumes DOMContentLoaded runs on every navigation can fail. Astro exposes lifecycle events such as astro:page-load for work that needs to run after navigation completes.

Prefer Astro-processed scripts and reusable initialization functions. Make event registration safe to repeat, and clean up observers or listeners when components are replaced.

## Respect reduced motion

The interface should respond to the visitor's motion preference. Astro's routing features account for prefers-reduced-motion, and custom CSS should do the same.

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 0.01ms;
  }
}
```

The exact transition styling depends on the browser API and the implementation. Keep the reduced-motion path simple and usable.

## Preserve navigation semantics

Use ordinary anchor elements for navigation. Keep page titles accurate, provide a clear main heading, and ensure the new route is announced when client-side navigation is enabled. Test keyboard focus after transitions, especially when persistent headers or dialogs are involved.

Do not intercept every link automatically if some destinations should trigger a full document navigation. External links, downloads, and special routes may need their normal behavior.

## Test beyond the happy path

Test back and forward navigation, direct URL loading, JavaScript disabled, reduced motion enabled, slow networks, and links that opt out of client-side routing. Confirm that scripts initialize once per page lifecycle and that scroll and focus behavior remain predictable.

Transitions are an enhancement. The durable architecture is still a collection of navigable documents with meaningful URLs.

*Make the page change feel smooth. Never make the web feel fragile.*
