import { describe, expect, it } from "bun:test";
import { createSatteriMarkdownProcessor } from "@astrojs/markdown-satteri";
import { stripLeadIn } from "./strip-lead-in";

const processor = await createSatteriMarkdownProcessor({
  mdastPlugins: [stripLeadIn],
});
const html = async (markdown: string) =>
  (await processor.render(markdown)).code.trim();

describe("stripLeadIn", () => {
  it.each([
    "This week's question:\\\n",
    "This week’s question:\\\n",
    "This week's question:\n",
  ])(
    "removes the heading, the lead-in and its line break: %j",
    async (leadIn) => {
      expect(
        await html(
          `## Interview question of the week\n\n${leadIn}**Sort it.** Quickly.\n\nExample:\n`
        )
      ).toBe("<p><strong>Sort it.</strong> Quickly.</p>\n<p>Example:</p>");
    }
  );

  it.each([
    "This week’s question is a puzzler!",
    "Last time, I had you sort a stack.",
  ])("keeps an opening line that says more: %s", async (opening) => {
    expect(
      await html(
        `## Interview question of the week\n\n${opening}\\\n**Sort it.**\n`
      )
    ).toBe(`<p>${opening}<br>\n<strong>Sort it.</strong></p>`);
  });

  it("leaves later headings and paragraphs alone", async () => {
    expect(
      await html(
        "**Sort it.**\n\n## Interview question of the week\n\nFiller.\n\nThis week's question: again\n"
      )
    ).toBe(
      '<p><strong>Sort it.</strong></p>\n<h2 id="interview-question-of-the-week">Interview question of the week</h2>\n<p>Filler.</p>\n<p>This week’s question: again</p>'
    );
  });
});
