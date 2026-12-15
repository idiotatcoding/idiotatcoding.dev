---
title: "Frontend Performance: Diagnose Before You Optimize"
description: "A measurement-led workflow for Core Web Vitals, image loading, JavaScript cost, and real-user performance."
pubDate: 2026-12-15
draft: false
tags: [Performance, Core Web Vitals, Frontend]
---

Performance work is easy to turn into a collection of rituals: minify another file, add a preload, remove a dependency, and hope the page feels faster. Optimization without diagnosis can make code more complicated while leaving the slow experience untouched.

Start with a user-visible symptom and a measurement.

## Understand the three Core Web Vitals

The Core Web Vitals focus on three aspects of experience:

- **Largest Contentful Paint (LCP):** how quickly the main content appears.
- **Interaction to Next Paint (INP):** how responsive the page feels across interactions.
- **Cumulative Layout Shift (CLS):** how much visible content moves unexpectedly.

As a practical target, aim for LCP at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.1 at the 75th percentile. These are field thresholds, not guarantees that every visit will match.

## Separate lab data from field data

Lab tools run controlled tests that help reproduce and diagnose issues. Field data represents real visits across devices, networks, and user behavior. Both matter.

Use a lab run to investigate a page and compare changes under repeatable conditions. Use real-user monitoring or available field datasets to understand whether the experience is healthy for actual visitors.

Do not treat one Lighthouse score as the whole truth. It is a useful diagnostic snapshot, not a universal performance certificate.

## Investigate LCP

Find the element that becomes the LCP candidate. If it is a hero image, check its dimensions, format, responsive source selection, and request priority. Avoid lazy-loading an image that is immediately visible and likely to become LCP.

If the LCP element is text, inspect render-blocking CSS, font loading, server response time, and whether unnecessary JavaScript delays rendering.

Preload only resources that are genuinely critical. A page with ten competing high-priority requests has not become more prioritized.

## Investigate INP

Long tasks on the main thread can delay input processing and the next paint. Look for expensive event handlers, large synchronous computations, unnecessary rerenders, and third-party scripts.

Break up work where possible. Defer non-essential features until needed. Keep event handlers focused, and avoid doing layout reads and writes in an uncontrolled loop.

A framework is not automatically the problem. Measure the actual interaction and identify the code that occupies the main thread.

## Investigate CLS

Reserve space for images, embeds, and other content that loads later. Provide intrinsic image dimensions or an aspect ratio. Avoid inserting banners above existing content without allocating space.

Font swaps can also affect layout. Choose fallback fonts with compatible metrics where possible, and test with the actual font-loading behavior.

## A repeatable workflow

1. Define the page and user journey that feels slow.
2. Record a baseline using the same test conditions.
3. Identify the relevant metric and likely element or interaction.
4. Inspect the network waterfall, performance trace, and layout shifts.
5. Make one targeted change.
6. Re-test under the same conditions.
7. Check field data after the change reaches real users.

Keep a short record of the hypothesis, change, and measured result. This prevents a performance regression from being remembered as an optimization.

## Avoid cargo-cult performance

Do not remove useful functionality to improve a synthetic score without understanding the user impact. Do not preload every font weight. Do not lazy-load every image indiscriminately. Do not add a complex caching layer before understanding the existing cache behavior.

A fast interface is the result of good prioritization, predictable rendering, and limited unnecessary work. The best optimization is the one that improves a measured user experience without making the system harder to maintain.

*Measure the bottleneck. Change the cause. Measure again.*
