---
title: "A Practical Field Guide to Markdown in This Blog"
description: "A visual reference to the Markdown syntax supported by this blog, from headings and text formatting to lists, links, tables, images, and code."
pubDate: 2026-12-15
updatedDate: 2026-12-15
draft: false
tags:
  - Markdown
  - Astro
  - Writing Guide
---

Markdown is a lightweight way to structure a document using plain text. This article is both a reference and a live demonstration: each section shows the source syntax and the result it produces.

The title above is the page's **H1 heading**. The blog template supplies it, so article content should normally begin with an H2 rather than adding a second H1.

## 1. Headings

Use one to six `#` characters to write an ATX heading. The number of characters determines the heading level.

```md
# Heading level 1
## Heading level 2
### Heading level 3
#### Heading level 4
##### Heading level 5
###### Heading level 6
```

The following headings demonstrate levels 2–6 as they appear in an article:

### Heading level 3

#### Heading level 4

##### Heading level 5

###### Heading level 6

A heading can also use Setext syntax. A line of equals signs creates an H1; hyphens create an H2.

```md
A Setext level-one heading
==========================

A Setext level-two heading
--------------------------
```

## 2. Paragraphs and line breaks

A blank line separates paragraphs. A single newline in the source is generally treated as a space, not as a visible line break.

This is the first paragraph.

This is a second paragraph.

To force a line break without starting a new paragraph, end a line with two spaces or use a backslash.

First line.  
Second line, after two trailing spaces.

Third line.\\
Fourth line, after a backslash.

## 3. Text emphasis and inline code

Markdown supports emphasis, strong emphasis, their combination, strikethrough, and inline code.

- *Italic text* uses one asterisk or underscore.
- **Bold text** uses two asterisks or underscores.
- ***Bold and italic text*** combines both.
- ~~Strikethrough text~~ uses two tildes.
- `inlineCode()` uses backticks and is useful for identifiers, commands, and short snippets.

Underscores work too: _italic_, __bold__, and ___bold italic___.

## 4. Links and references

A descriptive link makes its destination clear:

[CommonMark's Markdown help](https://commonmark.org/help/)

A direct URL can also be written as plain text: https://github.com

Email addresses can use the `mailto:` scheme: [hello@example.com](mailto:hello@example.com).

Reference-style links keep long destinations out of the paragraph:

Read the [GitHub Flavored Markdown specification][gfm] for more detail.

[gfm]: https://github.github.com/gfm/ "GitHub Flavored Markdown"

You can also use a reference-style link with a separate label:

The [CommonMark guide][markdown-help] is another useful reference.

[markdown-help]: https://commonmark.org/help/

## 5. Unordered, ordered, and nested lists

Unordered lists use hyphens, plus signs, or asterisks:

- First item
- Second item
  - Nested item
  - Another nested item
    - A deeper item
- Third item

Ordered lists use numbers followed by periods:

1. Inspect the input.
2. Reproduce the issue.
3. Change one thing at a time.
   1. Test the smallest case.
   2. Check the edge cases.
4. Verify the result.

The source numbers do not have to be sequential; Markdown will render an ordered list:

1. First step
1. Second step
1. Third step

## 6. Task lists

GitHub Flavored Markdown (GFM) adds checkboxes to list items. They are useful for static checklists in articles.

- [x] Read the source.
- [x] Reproduce the behavior.
- [ ] Verify the fix in a clean build.
- [ ] Document what changed.

These checkboxes are examples, not interactive controls.

## 7. Blockquotes

Start a line with `>` to quote text.

> A useful debugging note:
> the first explanation is a hypothesis, not a conclusion.

Blockquotes can contain other Markdown elements:

> **A small checklist**
>
> - Confirm the input.
> - Check the assumptions.
> - Record the result.
>
> A quote can contain more than one paragraph.

Nested blockquotes are possible too:

> First level.
>
> > Second level.

## 8. Horizontal rules

Three or more hyphens, asterisks, or underscores on a line create a thematic break.

---

The line above is a horizontal rule. It separates sections without adding another heading.

## 9. Code

Use single backticks for inline code: `npm run build`.

Use fenced code blocks for longer examples. Add a language identifier after the opening fence to request syntax highlighting from the Markdown renderer.

TypeScript:

```ts
type Result = {
  ok: boolean;
  message: string;
};

function report(result: Result): string {
  return result.ok ? "Build passed" : result.message;
}
```

Bash:

```bash
npm install
npm run check
npm run build
```

CSS:

```css
.prose code {
  font-family: var(--font-mono);
}
```

HTML:

```html
<main>
  <h1>One clear page title</h1>
  <p>Readable structure beats decorative noise.</p>
</main>
```

An indented code block is another Markdown form. Indent its lines by four spaces:

    const answer = 42;
    console.log(answer);

Code fences are usually easier to read and maintain.

## 10. Tables

GFM tables use pipes to separate columns and hyphens to separate the header from the body. Colons control alignment.

| Syntax | Purpose | Example |
|:--|:--:|--:|
| `**text**` | Bold | **Signal** |
| `*text*` | Italic | *Context* |
| `\`code\`` | Inline code | `debug()` |
| `~~text~~` | Strike | ~~Guesswork~~ |

Tables are best kept compact. On narrow screens, wide tables may require horizontal scrolling depending on the page layout.

## 11. Images

Use an exclamation mark, alternative text in square brackets, and the image path in parentheses.

![The interrupted cursor identity symbol](/brand/assets/mark.svg)

The alternative text describes the image for readers who cannot see it. Avoid using an image without meaningful alt text unless it is purely decorative.

Reference-style image syntax is also available:

![The interrupted cursor symbol][brand-mark]

[brand-mark]: /brand/assets/mark.svg "The IDIOT AT CODING mark"

## 12. Escaping Markdown characters

A backslash makes a Markdown punctuation character literal instead of interpreting it as syntax.

- \\*not italic\\* displays as \\*not italic\\*.
- \\# not a heading displays as \\# not a heading.
- \\[not a link\\](not-a-url) displays as \\[not a link\\](not-a-url).

This is useful when documenting Markdown itself.

## 13. GFM additions: autolinks and strikethrough

GFM automatically turns many bare web and email addresses into links:

https://github.com

The same extension supports strikethrough:

This behavior is ~~not~~ documented.

## 14. Footnotes

GFM footnotes let you add a note without interrupting the main paragraph. Here is a footnote reference.[^note]

[^note]: This is the footnote text. It appears at the reference location chosen by the Markdown renderer, usually in a notes section.

## 15. Raw HTML inside Markdown

Markdown documents can include limited HTML markup where it is useful. For example, the `<kbd>` element can represent a keyboard key: <kbd>Ctrl</kbd> + <kbd>C</kbd>.

Prefer ordinary Markdown when it expresses the same structure. Raw HTML is less portable between Markdown processors, and interactive components or arbitrary framework markup are not part of this blog's `.md` content format.

## 16. What this blog accepts

Articles are stored as Markdown files in `src/content/writing/`. The collection loads `.md` files and validates a small set of frontmatter fields:

- `title`: required article title.
- `description`: required summary, up to 180 characters.
- `pubDate`: required publication date.
- `updatedDate`: optional last-updated date.
- `draft`: optional boolean; drafts are excluded from the public blog.
- `tags`: optional list of strings.

This is a Markdown collection, not an MDX collection. Do not assume that JSX components, interactive embeds, custom callout directives, or arbitrary React/Astro components can be placed in an article.

The examples above cover the Markdown and GFM constructs used in this reference. The exact visual appearance is controlled by the site's stylesheet and browser defaults; syntax support does not mean every element has a custom visual treatment.

## A final note

Markdown is the format. Clear thinking is still the job.

*Make things. Break things. Understand things. Repeat.*
