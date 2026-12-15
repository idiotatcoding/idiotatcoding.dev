---
title: "A Markdown Note: Formatting Without the Fuss"
description: "A practical reference to Markdown and semantic HTML formatting supported by the blog, including typography, code, tables, keyboard keys, and native disclosures."
pubDate: 2026-12-15
draft: false
tags: [Markdown, Writing, Editorial]
---

Markdown is plain text with a little structure. It keeps an article readable in its source file while giving the published page enough hierarchy to guide the reader.

This note is a practical **formatting reference**. It covers everyday Markdown plus semantic HTML elements that can be used inside blog posts.

## Headings create structure

Use headings to divide a topic into meaningful sections. Keep the hierarchy in order:

### A subsection

#### A smaller subsection

A subsection belongs under the section above it. Avoid choosing a heading level just because its default size looks right.

## Emphasis adds meaning

- Use **bold** for a key term or an important distinction.
- Use *italics* for a light emphasis or a publication title.
- Use ~~strikethrough~~ when showing something that has been removed.
- Use `inline code` for identifiers, commands, filenames, and short snippets.

HTML provides a few additional text treatments:

- <u>Underlined text</u> can indicate an annotation, but should not be used as a substitute for link styling.
- <mark>Highlighted text</mark> draws attention to a short, relevant passage.
- <small>Small print</small> is suitable for side notes or caveats, not essential information.
- H<sub>2</sub>O uses subscript; E = mc<sup>2</sup> uses superscript.
- <del>Deprecated wording</del> and <ins>replacement wording</ins> can show editorial changes.
- <abbr title="HyperText Markup Language">HTML</abbr> uses an abbreviation with an explanatory title.
- A short quotation can use <q>inline quotation marks</q>.

## Lists make steps easier to scan

A short unordered list works well for related points:

- Keep paragraphs focused.
- Prefer descriptive link text.
- Use code fences for multi-line examples.

For a sequence, use an ordered list:

1. Write the content.
2. Check the rendered result.
3. Fix the parts that make the reader work too hard.

Nested lists are useful when a step has sub-steps:

1. Prepare the change.
   - Check the source file.
   - Keep the scope focused.
2. Verify the result.

Task-list syntax is also available in Markdown:

- [x] Add the example.
- [x] Check the formatting.
- [ ] Review it in the published layout.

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

For keyboard shortcuts, use the semantic HTML `<kbd>` element:

Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> to open the command palette.

Other useful code-related elements include <samp>Build completed successfully.</samp> for sample output and <var>PORT</var> for a variable name.

## Tables are for compact comparisons

| Element | Markdown or HTML | Typical use |
|---|---|---|
| Heading | `## Heading` | Section structure |
| Bold | `**text**` | Strong emphasis |
| Underline | `<u>text</u>` | Annotation |
| Highlight | `<mark>text</mark>` | Highlight a phrase |
| Keyboard key | `<kbd>Ctrl</kbd>` | Keyboard shortcuts |
| Disclosure | `<details>` | Expandable content |
| Inline code | \`code\` | Technical terms |

Tables can be wide, so on narrow screens they can be scrolled horizontally.

## Expandable content keeps details optional

The native HTML `<details>` and `<summary>` elements create a disclosure without JavaScript:

<details>
  <summary>Show the explanation</summary>

  This content stays hidden until the reader opens the disclosure. It is useful for optional context, longer explanations, or supplementary details that should not interrupt the main narrative.
</details>

The disclosure works with the browser's built-in interaction and remains usable with a keyboard.

## Images and captions

Markdown image syntax is concise:

![A graffiti-covered restroom wall featuring a painted retro computer displaying a Hello, World console message](https://idiotatcoding.dev/images/code-graffiti-bathroom.webp)

For more control over a caption, use semantic HTML:

<figure>
  <img src="https://idiotatcoding.dev/images/code-graffiti-bathroom.webp" alt="A graffiti-covered restroom wall featuring a painted retro computer displaying a Hello, World console message" width="800" height="600" loading="lazy" decoding="async">
  <figcaption>A graffiti-covered restroom turns a retro computer and its “Hello, World” message into street art.</figcaption>
</figure>

The optimized image is stored locally in the repository and served from the site's public assets. Always provide meaningful alternative text.

## Links, abbreviations, and references

Read the [Markdown Guide](https://www.markdownguide.org/basic-syntax/) for a broader syntax reference. Descriptive labels are more useful than links that only say “here”.

You can add explanatory information to an abbreviation: <abbr title="Cascading Style Sheets">CSS</abbr>.

A definition list can pair terms with their explanations:

<dl>
  <dt>Markdown</dt>
  <dd>A lightweight markup language for formatted text.</dd>
  <dt>HTML</dt>
  <dd>The markup language used to structure web content.</dd>
</dl>

## Other semantic HTML elements

A horizontal rule separates larger sections:

<hr>

A time element can expose a machine-readable date: <time datetime="2026-12-15">December 15, 2026</time>.

Use semantic elements because they describe the meaning of the content, not merely because they offer a particular visual treatment.

## A note about footnotes

Footnotes are useful for a brief qualification that would interrupt the main paragraph. This sentence has a supporting note.[^example]

[^example]: This is an example footnote. In this blog, the note is intended to appear directly below the paragraph that references it.

---

That covers the everyday toolkit. The point is not to use every element in every article; it is to choose the smallest amount of formatting that makes the content clearer.

*Plain text. Clear structure. Fewer excuses.*
