---
title: "Astro Internationalization: Build Language Routes with Intent"
description: "Plan localized URLs, language negotiation, fallback behavior, and translation boundaries in an Astro site."
pubDate: 2026-12-15
draft: false
tags: [Astro, i18n, Routing]
---

Adding a second language is not just translating headings. It changes URL structure, navigation, metadata, content organization, and the visitor's expectations when a translation does not exist.

Astro's internationalization routing can help manage localized paths, but the project still needs a clear content policy.

## Decide the URL strategy first

A common approach is to place each language under a path prefix, such as /en/ and /es/. This makes the language explicit in the URL, supports direct linking, and avoids guessing from a visitor's browser settings on every page.

A default language may use a prefix or omit it. Either choice can work, but consistency matters. Avoid having the same page accessible through multiple uncontrolled URL variants.

## Configure locales centrally

Astro's i18n configuration defines the supported locales, default locale, and routing behavior. Keep the list in one place and use the framework's locale-aware helpers where appropriate.

Do not scatter string comparisons such as pathname.startsWith across unrelated components. A centralized configuration is easier to update when a locale is added or renamed.

## Organize translated content

For a content-heavy site, decide whether translations share one content entry with locale fields or live as separate entries with a stable relationship. The right structure depends on editorial workflow and whether translations are published together.

Never assume every article has a translation. The language switcher should link to the corresponding localized page when it exists; otherwise, send visitors to a sensible localized landing page rather than a broken URL.

## Handle language negotiation carefully

The Accept-Language header can help choose an initial destination, but it should not override an explicit URL. Once a visitor follows a localized link or selects a language, the URL is the clearest expression of intent.

If the site redirects based on browser language, avoid redirect loops and make the behavior understandable. Search crawlers and visitors should be able to access stable localized URLs directly.

## Localize metadata and accessibility

Translate page titles, descriptions, navigation labels, date formats, and alternate text when the image's meaning requires it. Set the document language accurately with the html lang attribute. Use language annotations for passages that differ from the surrounding page language.

A translated page with untranslated metadata is still an incomplete localization.

## Search visibility and canonical relationships

Each language version should have its own canonical URL. Where appropriate, provide hreflang relationships for equivalent localized pages and an x-default target. Do not create hreflang links to translations that do not exist.

## Test the whole route matrix

Check direct visits, language switching, missing translations, trailing slashes, pagination, feeds, sitemaps, and redirects. Confirm that internal links stay in the selected locale where expected.

Internationalization becomes manageable when locale policy is explicit and routes are treated as part of the content model. Build the language structure before translating dozens of pages.

*Language is not a dropdown. It is a routing and content contract.*
