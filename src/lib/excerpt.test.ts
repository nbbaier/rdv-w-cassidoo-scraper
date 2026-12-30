import { describe, expect, it } from "bun:test";
import { excerptText, plainText } from "./excerpt";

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
    ).toBe("This week’s question is a puzzler!\\ Solve it.");
  });

  it("leaves plainText, which search matching uses, unchanged", () => {
    expect(plainText("## Interview question of the week\n\n**Hi**")).toBe(
      "Interview question of the week Hi"
    );
  });
});
