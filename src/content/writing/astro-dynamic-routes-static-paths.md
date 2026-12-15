---
title: "Astro Dynamic Routes: Generate URLs from Real Content"
description: "Use route parameters and getStaticPaths to create scalable static pages without hand-writing every URL."
pubDate: 2026-12-15
draft: false
tags: [Astro, Routing, Static Generation]
---

A site with ten articles should not need ten manually maintained page components. The layout and rendering logic are shared; only the content and URL change. Astro dynamic routes let a single page template generate many URLs from a data source.

## The filename defines the parameter

A file such as src/pages/blog/[slug].astro creates a dynamic route. During static generation, getStaticPaths returns the parameter values Astro should build.

```ts
import { getCollection } from "astro:content";

export async function getStaticPaths() {
  const posts = await getCollection(
    "writing",
    ({ data }) => !data.draft,
  );

  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}
```

Each returned object defines one generated route. The params object supplies URL parameters; props supplies data to the page component.

## Validate and normalize your source data

The route generator should not be responsible for repairing inconsistent content. Use a collection schema to validate required metadata and establish a stable ID or slug convention.

If slugs are generated from titles, think about collisions, punctuation, non-Latin characters, and what happens when an article title changes. A filename-based ID is often more stable than deriving the URL from a mutable headline.

## Read the route props in the page

The page receives the entry through Astro.props. Use the typed collection entry to render the title, description, date, and body. Keep the page template focused on presentation rather than repeating the collection query.

A missing entry should be impossible for a correctly generated static path, but request-time routes may still need explicit handling for unknown parameters.

## Static paths are a content inventory

getStaticPaths is not just routing glue. It defines which pages exist at build time. Filtering drafts here means draft articles do not become public routes. The same visibility rule should be applied to listing pages, feeds, sitemaps, and tag archives.

For a catch-all route, parameter values can represent nested paths. Use that flexibility only when the URL structure genuinely needs it; a flat slug is easier to reason about and redirect.

## Avoid accidental duplicate URLs

Choose one canonical trailing-slash policy and configure it consistently. Make sure pagination, tag pages, and article routes do not generate two URLs for the same content. Add canonical metadata and redirects when a slug changes.

## Test the generated output

After building, inspect the output directory. Confirm that each expected route exists, drafts are absent, internal links point to the canonical URL, and pages include the right metadata. A successful build proves the route function ran; it does not prove every URL is editorially correct.

Dynamic routes turn content into a predictable URL inventory. One template can serve hundreds of pages, provided the data contract and route policy stay explicit.

*One template. Many pages. No copy-pasted routes.*
