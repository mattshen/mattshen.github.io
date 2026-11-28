/**
 * Remark plugin that converts fenced ```mermaid code blocks into custom
 * `div.mermaid-diagram` nodes before syntax highlighters (Expressive Code /
 * Shiki) process `<pre><code>` blocks.
 */
export const remarkMermaid = () => tree => {
  const visit = node => {
    if (!node || typeof node !== "object") return;

    if (
      node.type === "code" &&
      typeof node.lang === "string" &&
      node.lang.toLowerCase() === "mermaid"
    ) {
      const source = typeof node.value === "string" ? node.value : "";
      node.type = "mermaid";
      node.data = {
        hName: "div",
        hProperties: {
          className: ["mermaid-diagram"],
          "data-mermaid-source": source,
          "data-pagefind-ignore": "",
        },
        hChildren: [
          {
            type: "element",
            tagName: "pre",
            properties: { className: ["mermaid-fallback"] },
            children: [{ type: "text", value: source }],
          },
        ],
      };
      return;
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        visit(child);
      }
    }
  };

  visit(tree);
};
