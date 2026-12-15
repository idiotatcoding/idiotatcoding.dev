---
title: "Typed Content Collections in Astro: Treat Markdown Like Data"
description: "Organize editorial content with Astro content collections, schema validation, and predictable static routes."
pubDate: 2026-12-15
draft: false
tags: [Astro, TypeScript, Content Architecture]
---

A folder full of Markdown files can become a small publishing system. The moment a site relies on titles, dates, descriptions, tags, and draft status, those files are no longer just text. They are content records with a shape that should be validated.

Astro content collections provide a way to define that shape and query it with typed data.

## Define the collection schema

A collection can use a loader to discover files and a schema to validate frontmatter:

```ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const writing = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/writing",
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1).max(180),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { writing };
```

The schema documents what each article needs and catches malformed content during the build. A short description limit, for example, prevents an editor from accidentally placing an entire introduction into a metadata field.

## Query content deliberately

Use `getCollection` to retrieve entries. Filter drafts before rendering public pages:

```ts
import { getCollection } from "astro:content";

const entries = await getCollection(
  "writing",
  ({ data }) => !data.draft,
);

const sortedEntries = entries.sort(
  (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
);
```

Sort a copied array if the original collection result is reused elsewhere. Make the public visibility rule explicit rather than relying on every page author to remember it.

## Generate static article routes

A file-based content identifier can become a route parameter:

```ts
import { getCollection } from "astro:content";

export async function getStaticPaths() {
  const entries = await getCollection(
    "writing",
    ({ data }) => !data.draft,
  );

  return entries.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}
```

The page can render the entry content and use validated metadata for the title, description, tags, and publication date. This keeps the editorial source in Markdown while the layout remains a reusable Astro component.

## Keep content and presentation separate

Do not turn every article into a custom component tree. Markdown is well suited to headings, paragraphs, lists, links, images, and code examples. If a genuinely interactive widget is required, build it as a deliberate page or component integration rather than assuming ordinary Markdown can execute arbitrary framework code.

Keep reusable presentation in Astro components and the content in the collection. That separation makes articles easier to review and less coupled to the site's implementation.

## Make the publishing workflow predictable

A useful content workflow includes a frontmatter template, a consistent filename and slug convention, a draft flag, a build check that validates every entry, a preview step before production, and a clear rule for publication dates and updates.

The build should fail when required metadata is missing. A broken article should not quietly disappear from the listing because its date was misspelled.

## When a collection is too much

A handful of static pages may not need a content collection. But for a blog with repeated metadata and generated routes, a schema provides a valuable boundary between writing and implementation.

Treating Markdown as typed content does not make writing less creative. It makes the publishing machinery less surprising.

*The article is prose. Its metadata is an interface contract.*
