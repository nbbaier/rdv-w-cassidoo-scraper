import { describe, expect, it } from "bun:test";
import { file } from "bun";
import { excerptText, plainText } from "./excerpt";

const FRONTMATTER = /^---\n[\s\S]*?\n---\n/u;

describe("excerptText", () => {
  it("drops the section heading and the plain lead-in", () => {
    for (const leadIn of [
      "This week's question:\\\n",
      "This week’s question:\\\n",
      "This week's question:\n",
      "",
    ]) {
      expect(
        excerptText(
          `\n## Interview question of the week\n\n${leadIn}**Given an array**, sort it.\n`
        )
      ).toBe("Given an array, sort it.");
    }
  });

  it("keeps lead-ins that carry their own information", () => {
    expect(
      excerptText(
        "## Interview question of the week\n\nThis week’s question is a puzzler!\\\n**Solve it.**"
      )
    ).toBe("This week’s question is a puzzler! Solve it.");
    expect(
      excerptText(
        "## Interview question of the week\n\nThis week's question is sponsored by **Acme**.\\\nSolve it."
      )
    ).toBe("This week's question is sponsored by Acme. Solve it.");
    expect(
      excerptText(
        "## Interview question of the week\n\nThis week's question is brought to you by a reader. Thank you!\\\nSolve it."
      )
    ).toBe(
      "This week's question is brought to you by a reader. Thank you! Solve it."
    );
  });

  it("keeps the section heading in full text for search", () => {
    expect(plainText("## Interview question of the week\n\n**Hi**")).toBe(
      "Interview question of the week Hi"
    );
  });
});

describe("plainText", () => {
  it("removes formatting and links without separating inline text", () => {
    expect(
      plainText(
        "# A heading\n\n**Bold**, *italic*, _also italic_, ~~deleted~~ and [a **link**](https://example.com).\n\nA[linked][ref]word.\n\n[ref]: https://example.com"
      )
    ).toBe(
      "A heading Bold, italic, also italic, deleted and a link. Alinkedword."
    );
  });

  it.each([
    ["strong", "**Given `n`, print**", "Given n, print"],
    ["emphasis", "*Given `n`, print*", "Given n, print"],
    ["delete", "~~Given `n`, print~~", "Given n, print"],
    ["link", "[Given `n`, print](https://example.com)", "Given n, print"],
    [
      "linkReference",
      "[Given `n`, print][ref]\n\n[ref]: https://example.com",
      "Given n, print",
    ],
    ["heading", "## Given `n`, print", "Given n, print"],
    ["tableCell", "| Given `n`, print |\n| - |", "Given n, print"],
    [
      "imageReference",
      "![an array][ref]\n\n[ref]: https://example.com/image.png",
      "an array",
    ],
  ])("does not separate inline text inside %s", (_type, markdown, expected) => {
    expect(plainText(markdown)).toBe(expected);
  });

  it("keeps a leading block between thematic breaks", () => {
    expect(plainText("---\nfirst: line\n---\n\nSecond")).toBe(
      "first: line Second"
    );
  });

  it("decodes Markdown escapes and entities, keeping literal punctuation", () => {
    expect(
      plainText(String.raw`\# C# uses a_b, 2*3, (x), \[y\], \* and &amp;.`)
    ).toBe("# C# uses a_b, 2*3, (x), [y], * and &.");
  });

  it("preserves code verbatim except for collapsed whitespace", () => {
    expect(
      plainText(
        "Use `rotateArray(int[] arr, n)` and `a_b * (c) # [d] \\*`.\n\n```ts\nconst arr = [1, 2];\n  rotateArray(arr, n); // **literal**\n```\n\n    # indented [code](x)\n"
      )
    ).toBe(
      "Use rotateArray(int[] arr, n) and a_b * (c) # [d] \\*. const arr = [1, 2]; rotateArray(arr, n); // **literal** # indented [code](x)"
    );
  });

  it("separates blocks, list items, hard breaks and table cells", () => {
    expect(
      plainText(
        "First\\\nsecond\nthird\n\n- **one**\n- two\n  - nested\n\n1. three\n2. four\n\n> quote\n\n---\n\n| A | B |\n| - | - |\n| C | D |"
      )
    ).toBe("First second third one two nested three four quote A B C D");
  });

  it("returns an empty line for empty content and keeps image alt text", () => {
    expect(plainText("\n\t")).toBe("");
    expect(plainText("![an array](image.png)")).toBe("an array");
  });

  it.each([
    ["2018-03-26", "Given an n*n matrix (or 2D array) of elements"],
    ["2018-05-29", "the sum of 1*1! + 2*2! +... + n*n!"],
    ["2017-05-20", "rotateArray(int[] arr, n)"],
    ["2018-06-12", "closestProduct([5,3,8,2,7], 42);"],
    ["2017-08-19", "prints * exactly 20 times"],
  ])(
    "preserves the question's characters in %s (#47)",
    async (date, expected) => {
      const stored = await file(
        new URL(`../content/questions/${date}.md`, import.meta.url)
      ).text();
      const body = stored.replace(FRONTMATTER, "");
      expect(plainText(body)).toContain(expected);
      expect(excerptText(body)).toContain(expected);
      // The browser lowercases the query and looks for it in this search text.
      expect(plainText(body).toLowerCase()).toContain(expected.toLowerCase());
    }
  );
});
