import { markdownToMdast } from "satteri";

/** The fields this text reader consumes from the Markdown tree. */
interface TextNode {
  alt?: string | null;
  children?: TextNode[];
  type: string;
  value?: string;
}

const SECTION_HEADING = /^\s*#+\s*Interview question of the week\s*/iu;
const LEAD_IN = /^This week[’']s question:\\?\s*/u;

function textContent(node: TextNode): string {
  switch (node.type) {
    case "text":
    case "inlineCode":
    case "code":
      return node.value ?? "";
    case "break":
    case "thematicBreak":
      return " ";
    case "image":
    case "imageReference":
      return node.alt ?? "";
    case "emphasis":
    case "paragraph":
    case "heading":
    case "tableCell":
    case "strong":
    case "delete":
    case "link":
    case "linkReference":
      return node.children?.map(textContent).join("") ?? "";
    default:
      return node.children?.map(textContent).join(" ") ?? "";
  }
}

/**
 * Read Markdown's text and code values, preserving literal punctuation and
 * decoded escapes. Block boundaries and whitespace become a single space.
 * GFM matches the question-page parser; typography stays as the author wrote it.
 * The body has no frontmatter left, so a leading `---` block is content.
 */
export function plainText(body: string): string {
  const tree = markdownToMdast(body, {
    features: { frontmatter: false, gfm: true },
  });
  return textContent(tree).replace(/\s+/gu, " ").trim();
}

/**
 * Plain text for a card excerpt: the body without the section heading and the
 * "This week's question:" lead-in that nearly every Question opens with.
 * Sponsor and thank-you variants of the lead-in are kept, since they say more.
 */
export function excerptText(body: string): string {
  return plainText(body.replace(SECTION_HEADING, "").replace(LEAD_IN, ""));
}
