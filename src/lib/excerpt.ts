/**
 * Strips basic markdown syntax and collapses whitespace into a single
 * plain-text line, suitable for excerpts and full-text search matching.
 */
const MARKDOWN_CHARS = /[#*`[\]()]/gu;
const SECTION_HEADING = /^\s*#+\s*Interview question of the week\s*/iu;
const LEAD_IN = /^This week[’']s question:\\?\s*/u;

export function plainText(body: string): string {
  return body.replace(MARKDOWN_CHARS, "").replace(/\n+/gu, " ").trim();
}

/**
 * Plain text for a card excerpt: the body without the section heading and the
 * "This week's question:" lead-in that nearly every Question opens with.
 * Sponsor and thank-you variants of the lead-in are kept, since they say more.
 */
export function excerptText(body: string): string {
  return plainText(body.replace(SECTION_HEADING, "").replace(LEAD_IN, ""));
}
