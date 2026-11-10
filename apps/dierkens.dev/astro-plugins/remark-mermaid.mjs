const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Turns ```mermaid fences into <pre class="mermaid"> so Shiki skips them;
 * MermaidLoader renders them client-side.
 * @type {import('@astrojs/markdown-remark').RemarkPlugin}
 */
export function remarkMermaid() {
  return function (tree) {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === "code" && child.lang === "mermaid") {
          return {
            type: "html",
            value: `<pre class="mermaid">${escapeHtml(child.value)}</pre>`,
          };
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
