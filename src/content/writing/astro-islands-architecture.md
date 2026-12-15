---
title: "Astro Islands: Add Interactivity Without Turning Every Page into an App"
description: "Understand Astro's island architecture, hydration directives, and how to choose the smallest client-side boundary for an interactive feature."
pubDate: 2026-12-15
draft: false
tags: [Astro, Islands Architecture, Performance]
---

Astro's central performance idea is not that JavaScript is bad. It is that most pages do not need every component to become a client-side application. An article, documentation page, or product description can often be delivered as HTML, while a search box or interactive chart receives JavaScript only where it is useful.

That is the purpose of island architecture.

## A page can be mostly HTML

Astro components render to HTML by default. They do not ship a client-side runtime simply because they are components. A framework component becomes a client island when you add a client directive such as client:load or client:visible.

This creates a deliberate boundary: the static page is the surrounding document; the island is the independently hydrated interactive feature.

## Choose a hydration directive by user need

The common directives represent different loading strategies:

- **client:load** hydrates as soon as possible. Use it for interaction that is immediately central to the page.
- **client:idle** waits until the browser is idle. It can suit secondary enhancements that should not compete with initial rendering.
- **client:visible** waits until the component approaches the viewport. It is useful for below-the-fold widgets.
- **client:media** hydrates when a CSS media query matches, for example a control only shown on wide layouts.
- **client:only** skips server rendering for that component and renders it in the browser. Use it only when the component genuinely cannot render on the server.

Do not choose a directive by habit. Ask when the feature becomes useful and how costly it is to initialize.

## Keep the island boundary small

A common mistake is to hydrate an entire page because one small control needs state. Instead, isolate the interactive part.

A product page might render its title, description, price, and images as ordinary Astro output. A quantity selector or live availability control can be a small island. The rest of the page remains useful even if JavaScript is delayed or unavailable.

## Props cross a serialization boundary

An island receives props from the server-rendered page. Those props need to be serializable. Pass the data the component needs, not a server object, database connection, or large content structure that can be queried or rendered outside the browser component.

Keep secrets and privileged operations on the server. Client-side code is visible to visitors.

## Measure the result

Island architecture is a design constraint, not a performance score by itself. A page can still be slow because of oversized images, render-blocking CSS, third-party scripts, or a very large island.

Inspect the built output and network requests. Check how much JavaScript is loaded on a route, whether the interactive component hydrates at the right moment, and whether the static content remains readable before hydration.

## When not to use an island

A disclosure that can be implemented with native HTML, a simple anchor, or a CSS interaction may not need a framework component. Prefer browser capabilities when they meet the requirement.

Astro works best when interactivity is intentional. Keep the document static by default, hydrate only the features that need a browser runtime, and let each island earn the JavaScript it receives.

*The ocean can stay HTML. Only the islands need JavaScript.*
