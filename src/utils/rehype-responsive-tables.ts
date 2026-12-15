import type { Element, Root } from "hast";

function wrapTables(parent: Root | Element): void {
  for (let index = 0; index < parent.children.length; index += 1) {
    const child = parent.children[index];

    if (!child || child.type !== "element") continue;

    if (child.tagName === "table") {
      const wrapper: Element = {
        type: "element",
        tagName: "div",
        properties: {
          className: ["table-scroll"],
          role: "region",
          tabIndex: 0,
          ariaLabel: "Scrollable table",
        },
        children: [child],
      };

      parent.children[index] = wrapper;
      continue;
    }

    wrapTables(child);
  }
}

export default function rehypeResponsiveTables() {
  return (tree: Root): void => {
    wrapTables(tree);
  };
}
