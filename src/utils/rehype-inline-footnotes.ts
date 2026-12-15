import type { Element, Root, RootContent } from "hast";

function visit(
  node: Root | Element,
  callback: (node: Element, parent: Root | Element | null) => void,
  parent: Root | Element | null = null,
): void {
  if (node.type === "element") callback(node, parent);

  for (const child of node.children ?? []) {
    if (child.type === "element") visit(child, callback, node);
  }
}

function getFootnoteId(href: unknown): string | null {
  if (typeof href !== "string" || !href.startsWith("#")) return null;

  const id = decodeURIComponent(href.slice(1));
  return id.startsWith("user-content-") ? id : `user-content-${id}`;
}

export default function rehypeInlineFootnotes() {
  return (tree: Root): void => {
    const footnotes = new Map<string, Element>();
    const footnoteSections: Array<{ parent: Root | Element; node: Element }> = [];

    visit(tree, (node, parent) => {
      const isFootnoteSection =
        node.tagName === "section" &&
        (node.properties?.dataFootnotes === true ||
          (Array.isArray(node.properties?.className) &&
            node.properties.className.includes("footnotes")));

      if (isFootnoteSection && parent) {
        footnoteSections.push({ parent, node });
        visit(node, (child) => {
          if (child.tagName === "li" && typeof child.properties?.id === "string") {
            footnotes.set(child.properties.id, child);
          }
        });
      }
    });

    if (footnotes.size === 0) return;

    visit(tree, (paragraph, parent) => {
      if (paragraph.tagName !== "p" || !parent) return;

      const referencedIds = new Set<string>();
      visit(paragraph, (node) => {
        if (node.tagName !== "a") return;
        const id = getFootnoteId(node.properties?.href);
        if (id && footnotes.has(id)) referencedIds.add(id);
      });

      if (referencedIds.size === 0) return;

      const siblings = parent.children;
      const paragraphIndex = siblings.indexOf(paragraph as RootContent);
      if (paragraphIndex < 0) return;

      const notes = [...referencedIds].map((id) => {
        const footnote = footnotes.get(id);
        if (!footnote) return null;

        return {
          type: "element" as const,
          tagName: "aside",
          properties: {
            id,
            className: ["footnote-note"],
            role: "note",
            ariaLabel: "Footnote",
          },
          children: footnote.children,
        } satisfies Element;
      }).filter((note): note is Element => note !== null);

      siblings.splice(paragraphIndex + 1, 0, ...notes);
      for (const id of referencedIds) footnotes.delete(id);
    });

    for (const { parent, node } of footnoteSections) {
      const remaining = [...footnotes.values()];
      if (remaining.length === 0) {
        parent.children = parent.children.filter((child) => child !== node);
      } else {
        for (const child of node.children) {
          if (child.type === "element" && child.tagName === "ol") {
            child.children = child.children.filter(
              (item) => item.type !== "element" || item.tagName !== "li" ||
                typeof item.properties?.id !== "string" ||
                footnotes.has(item.properties.id),
            );
          }
        }
      }
    }
  };
}
