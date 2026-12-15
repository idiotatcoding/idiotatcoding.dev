---
title: "Focus States Are Interface Design, Not Browser Decoration"
description: "Design visible keyboard focus, predictable tab order, and accessible interaction states without breaking native behavior."
pubDate: 2026-12-15
draft: false
tags: [CSS, Accessibility, UI Design]
---

A button can look polished with a mouse hovering over it and still be unusable for someone navigating by keyboard. Focus is not an implementation detail to tidy up at the end. It is a visible state of the interface, just like hover, pressed, disabled, or selected.

The browser provides a focus model. Good CSS makes that model easier to see.

## Do not remove the outline without a replacement

This rule is common and harmful:

```css
:focus { outline: none; }
```

It removes a visible signal from keyboard users. If the default outline does not fit the design, replace it with a clear indicator:

```css
:where(a, button, input, select, textarea):focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}
```

The `:focus-visible` pseudo-class lets the browser apply focus styling when it determines that a visible indicator is appropriate, commonly during keyboard navigation. It is generally a better fit than styling every pointer click as if it were keyboard focus.

## Make focus distinct from hover

Hover indicates a pointer is over an element. Focus indicates the element is the current keyboard interaction target. They may share some visual language, but they are not the same state.

```css
.button:hover { background: var(--color-button-hover); }
.button:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}
```

Do not rely on a subtle color shift that is difficult to see against the surrounding surface. Check contrast and ensure the indicator is not clipped by an ancestor's `overflow: hidden`.

## Preserve a logical tab order

The DOM order should normally match the visual and reading order. Avoid positive `tabindex` values to manually choreograph navigation. They create a second ordering system that is difficult to maintain.

Use `tabindex="0"` only when a custom element genuinely needs to enter the natural tab sequence. Use `tabindex="-1"` when an element needs to be focusable programmatically but should not be part of normal tab navigation, such as a heading targeted after navigation or an error summary.

Prefer native buttons, links, inputs, and selects. A clickable `div` requires extra work to reproduce keyboard activation, focusability, and semantics.

## Focus management after dynamic changes

When a dialog opens, focus should move into it and remain within it while it is modal. When it closes, focus should return to the element that opened it, if that element still exists.

For route changes or asynchronous form submissions, decide whether focus needs to move to a new heading, status message, or error summary. Do not move focus merely because something changed; unexpected focus jumps are disruptive.

## Test the real sequence

Put the mouse aside:

1. Reload the page and press Tab.
2. Confirm the first focus target is sensible.
3. Continue through links and controls in a logical order.
4. Use Enter and Space where expected.
5. Open and close dialogs.
6. Submit forms with errors.
7. Check focus at narrow widths and high zoom.

Also test the focus indicator against every surface it can appear on. A color that works on a light card may disappear on a dark header.

## Native behavior is a feature

Custom controls can be appropriate, but they carry a larger accessibility and maintenance cost. If a native element already provides the behavior, start there and style it carefully.

A visible focus state is a small design element with a large job: it tells people where they are and what will happen next. Treat it as part of the component contract, not as optional browser chrome.

*If the focus disappears, so does the user's place in the interface.*
