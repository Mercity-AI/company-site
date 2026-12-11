// The page template renders the title as the page's only <h1>. Posts
// imported from Webflow and Notion often use top-level headings for their
// sections, which gives a page up to 30 <h1>s. When a body has any <h1>,
// shift every heading in it down one level (h1 -> h2, h2 -> h3, ...),
// so the outline keeps its shape and the title stays the only <h1>.
const LEVEL = /^h([1-6])$/;

export default function rehypeDemoteHeadings() {
  return (tree) => {
    const headings = [];
    const visit = (node) => {
      if (node.type === 'element' && LEVEL.test(node.tagName)) headings.push(node);
      node.children?.forEach(visit);
    };
    visit(tree);
    if (!headings.some((h) => h.tagName === 'h1')) return;
    for (const h of headings) {
      const level = Number(h.tagName[1]);
      h.tagName = `h${Math.min(level + 1, 6)}`;
    }
  };
}
