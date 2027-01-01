import { describe, expect, it } from "bun:test";
import { Glob } from "bun";
import relationships from "../content/question-relationships.json" with {
  type: "json",
};
import { indexRepeats } from "./repeats";

const IDS = ["2020-01-06", "2021-01-04", "2022-01-03", "2023-01-02"];

describe("indexRepeats", () => {
  it("maps every member to its group, oldest first", () => {
    const index = indexRepeats(
      [["2022-01-03", "2020-01-06", "2021-01-04"]],
      IDS
    );
    const group = ["2020-01-06", "2021-01-04", "2022-01-03"];
    for (const id of group) {
      expect(index.get(id)).toEqual(group);
    }
    expect(index.has("2023-01-02")).toBe(false);
  });

  it("rejects bad groups", () => {
    const cases: [string[][], string][] = [
      [[["2020-01-06", "1999-01-01"]], "unknown Question: 1999-01-01"],
      [[["2020-01-06"]], "at least two Questions"],
      [[["2020-01-06", "2020-01-06"]], "same Question twice"],
      [
        [
          ["2020-01-06", "2021-01-04"],
          ["2021-01-04", "2022-01-03"],
        ],
        "2021-01-04 is in more than one Repeat group",
      ],
    ];
    for (const [groups, message] of cases) {
      expect(() => indexRepeats(groups, IDS)).toThrow(message);
    }
  });

  it("accepts the stored relationships", () => {
    const files = new Glob("*.md").scanSync(
      `${import.meta.dir}/../content/questions`
    );
    const ids = [...files].map((name) => name.replace(".md", ""));
    expect(indexRepeats(relationships.repeats, ids).size).toBe(
      relationships.repeats.flat().length
    );
  });
});
