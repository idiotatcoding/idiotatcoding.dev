---
title: "Design Tokens with CSS Custom Properties: One Source of Truth"
description: "Organize color, spacing, and typography tokens so components stay consistent without turning CSS into a configuration maze."
pubDate: 2026-12-15
draft: false
tags: [CSS, Design Systems, Architecture]
---

A design token is a named decision. Instead of repeating a color value in twelve components, a token gives that decision one stable name and one place to change.

CSS custom properties make tokens available to the browser at runtime. They are simple, composable, and work without a JavaScript theme engine.

## Separate raw values from semantic roles

A palette describes available values. A semantic layer describes what the interface uses them for.

```css
:root {
  /* Primitive palette */
  --ink-950: #17191f;
  --ink-700: #454b57;
  --paper-50: #f7f7f4;
  --signal-500: #e35b4f;

  /* Semantic roles */
  --color-background: var(--paper-50);
  --color-text: var(--ink-950);
  --color-text-muted: var(--ink-700);
  --color-accent: var(--signal-500);
}
```

Components should normally consume semantic tokens:

```css
.button-primary {
  color: var(--color-background);
  background: var(--color-text);
}
.link { color: var(--color-accent); }
```

This means a theme can change the underlying palette without rewriting every component.

## Scope themes intentionally

A dark theme can override semantic roles while leaving the primitive palette intact:

```css
[data-theme="dark"] {
  --color-background: #17191f;
  --color-text: #f7f7f4;
  --color-text-muted: #b6bbc5;
  --color-accent: #ff8175;
}
```

Prefer a small set of explicit theme scopes over scattering mode checks through component styles. If the theme follows the operating system, use `prefers-color-scheme`; if the site offers a manual toggle, ensure the selected preference has a clear precedence.

## Tokens need constraints

A token system can become a junk drawer if every one-off value receives a permanent name. Create tokens for repeated decisions or values with clear semantic meaning. Keep truly local adjustments local.

Useful token categories include color roles, spacing, typography, shape, motion, and layout. Do not create twenty spacing tokens if four or five values cover the actual interface.

## Make missing values fail visibly

CSS custom properties support fallbacks:

```css
.card { color: var(--color-text, #17191f); }
```

Fallbacks can be useful for resilient components, but they can also hide a missing token. In a controlled design system, a missing required token should be caught during development rather than silently replaced with a random value.

## Connect tokens to Tailwind carefully

If Tailwind is part of the stack, decide which layer owns the source of truth. A practical approach is to define semantic custom properties in CSS and expose them to the utility framework using its supported theme mechanism. Avoid maintaining one palette in a JavaScript config and a second, slightly different palette in CSS.

The objective is not to use tokens everywhere for their own sake. It is to make shared decisions consistent and easy to revise.

## Accessibility is part of the token system

A color token is not automatically accessible because it has a name. Test actual foreground/background pairs, including hover, focus, disabled, and error states. Normal text generally needs a contrast ratio of at least 4.5:1 under WCAG AA; large text has a lower threshold. Do not communicate status with color alone.

## A maintenance test

When the brand accent changes, can you update one semantic mapping and have links, buttons, focus rings, and highlights respond coherently? If not, the system has duplicated decisions.

Tokens are useful when they reduce the number of places a human must remember. Keep the names semantic, the scale small, and the implementation boring.

*One decision. One name. Fewer surprises.*
