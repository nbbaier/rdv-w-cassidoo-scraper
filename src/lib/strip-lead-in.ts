/**
 * Markdown (mdast) plugin for the question page. Every stored Question body
 * opens with an "Interview question of the week" heading and, usually, a
 * "This week's question:" line. Both repeat what the page already says, so
 * they are dropped at render time. The stored bodies stay exactly as the
 * scraper wrote them.
 *
 * Lead-ins that say more ("This week's question is sponsored by…") are kept.
 */
import type { SatteriProcessorOptions } from "@astrojs/markdown-satteri";

type MdastPlugin = NonNullable<SatteriProcessorOptions["mdastPlugins"]>[number];

const HEADING = /^interview question of the week$/iu;
const LEAD_IN = /^This week[’']s question:\s*/u;

export const stripLeadIn = {
  heading(node, ctx) {
    if (
      ctx.parent(node)?.type === "root" &&
      ctx.indexOf(node) === 0 &&
      HEADING.test(ctx.textContent(node).trim())
    ) {
      ctx.removeNode(node);
    }
  },
  name: "strip-lead-in",
  paragraph(node, ctx) {
    // The opening paragraph: first in the body, or second after the heading.
    const index = ctx.indexOf(node) ?? Number.POSITIVE_INFINITY;
    const [first, second] = node.children;
    if (
      ctx.parent(node)?.type !== "root" ||
      index > 1 ||
      first?.type !== "text" ||
      !LEAD_IN.test(first.value)
    ) {
      return;
    }
    const rest = first.value.replace(LEAD_IN, "");
    if (rest !== "") {
      ctx.replaceNode(first, { type: "text", value: rest });
      return;
    }
    // The lead-in usually ends in a hard line break; that goes too.
    const keep = node.children.slice(second?.type === "break" ? 2 : 1);
    if (keep.length === 0) {
      ctx.removeNode(node);
    } else {
      ctx.setProperty(node, "children", keep);
    }
  },
} satisfies MdastPlugin;
