---
title: "Astro Content Collections: Validate Your Editorial Data"
description: "Build a dependable content model with Astro loaders, Zod schemas, typed queries, and explicit draft filtering."
pubDate: 2026-12-15
draft: false
tags: [Astro, Content Collections, TypeScript]
---

A Markdown folder starts out simple. Then articles acquire titles, descriptions, dates, tags, authors, and draft states. At that point, content is structured data, even if its source files are written by humans.

Astro content collections provide a typed boundary between editorial files and the pages that render them.

## Define the collection contract

A collection configuration declares where entries come from and what their frontmatter must contain. With a glob loader, a directory of Markdown files can be discovered at build time.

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
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { writing };
```

The schema is more than autocomplete. It turns editorial expectations into build-time validation. A missing date or malformed tag list becomes a visible problem instead of a mystery on the published site.

## Query with the collection API

Use getCollection to retrieve entries. Filter drafts at the query boundary:

```ts
import { getCollection } from "astro:content";

const articles = await getCollection(
  "writing",
  ({ data }) => !data.draft,
);

const newestFirst = [...articles].sort(
  (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
);
```

Sorting a copied array avoids mutating a collection result that another part of the page may reuse.

## Treat IDs as route data

For a file-based collection, an entry ID can become a slug parameter:

```ts
import { getCollection } from "astro:content";

export async function getStaticPaths() {
  const articles = await getCollection(
    "writing",
    ({ data }) => !data.draft,
  );

  return articles.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}
```

This keeps the route list derived from the content itself. The page template receives a typed entry and can render its validated metadata and body.

## Separate editorial policy from presentation

Decide which fields are mandatory, whether updatedDate is optional, how tags are normalized, and how drafts are treated. Keep those rules in one place. Avoid repeating slightly different draft filters in the homepage, archive, tag pages, and RSS feed.

For larger projects, loaders can source content from systems beyond local files. The collection API gives templates a consistent typed interface regardless of where entries originate.

## Make the build your editorial quality gate

A useful workflow validates every entry, builds all generated routes, and fails before deployment if content is malformed. Review the rendered output too: schema validation cannot tell whether a headline is clear or whether an image has useful alternative text.

Content collections make Markdown dependable without making writing complicated. The files remain readable, while the site gains a contract it can check.

*Markdown is the source. The schema is the agreement.*
