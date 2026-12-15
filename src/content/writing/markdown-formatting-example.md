---| Inline code | `code` | Technical terms |
title: "A Markdown Note: Formatting Without the Fuss"
description: "A compact example of the Markdown syntax supported by the blog, including headings, emphasis, lists, links, code, tables, and inline footnotes."
pubDate: 2026-12-15
draft: false
tags: [Markdown, Writing, Editorial]
---

Markdown is plain text with a little structure. It keeps an article readable in its source file while giving the published page enough hierarchy to guide the reader.

This note is a small **formatting reference**. It is intentionally practical: no elaborate layout tricks, just the elements an article is likely to need.

## Headings create structure

Use headings to divide a topic into meaningful sections. Keep the hierarchy in order:

### A subsection

A subsection belongs under the section above it. Avoid choosing a heading level just because its default size looks right.

## Emphasis adds meaning

- Use **bold** for a key term or an important distinction.
- Use *italics* for a light emphasis or a publication title.
- Use ~~strikethrough~~ when showing something that has been removed.
- Use `inline code` for identifiers, commands, filenames, and short snippets.

## Lists make steps easier to scan

A short unordered list works well for related points:

- Keep paragraphs focused.
- Prefer descriptive link text.
- Use code fences for multi-line examples.

For a sequence, use an ordered list:

1. Write the content.
2. Check the rendered result.
3. Fix the parts that make the reader work too hard.

## Quotes give context

> Good formatting does not make weak ideas stronger. It makes useful ideas easier to follow.

Use blockquotes for material that is genuinely quoted or deliberately set apart, not as decoration.

## Code should be readable

A short command can stay inline: run `npm run check` before committing.

For a multi-line example, use a fenced code block and specify its language:

```ts
type Note = {
  title: string;
  tags: string[];
  published: boolean;
};

const example: Note = {
  title: "A Markdown Note",
  tags: ["Markdown", "Writing"],
  published: true,
};
```

## Tables are for compact comparisons

| Element | Markdown syntax | Typical use |
|---|---|---|
| Heading | `## Heading` | Section structure |
| Bold | `**text**` | Strong emphasis |
| Link | `[label](https://example.com)` | Navigation |
| Inline code | `\`code\`` | Technical terms |

## Links should explain their destination

Read the [Markdown guide](https://www.markdownguide.org/basic-syntax/) for a broader syntax reference. Descriptive labels are more useful than links that only say “here”.

## A note about footnotes

Footnotes are useful for a brief qualification that would interrupt the main paragraph. This sentence has a supporting note.[^example]

[^example]: This is an example footnote. In this blog, the note is intended to appear directly below the paragraph that references it.

---

That covers the everyday toolkit. The point is not to use every element in every article; it is to choose the smallest amount of formatting that makes the content clearer.

*Plain text. Clear structure. Fewer excuses.*
