// PROTOTYPE (#35): four ways to show Repeats, switchable with the dev-only picker.
// Everything in this folder, and src/styles/repeats-prototype.css, goes away
// once a design is chosen.
import relationships from "../../content/question-relationships.json" with {
  type: "json",
};
import { indexRepeats } from "../../lib/repeats";

export const DESIGNS = [
  { id: "a", name: "Date line" },
  { id: "b", name: "Stacked notes" },
  { id: "c", name: "Tabs" },
  { id: "d", name: "Compare" },
] as const;

// Not a real group: 2026-02-09 is a Variant. No group of three is known yet,
// and the designs have to cope with one.
const TEST_GROUP = ["2020-08-17", "2021-04-19", "2026-02-09"];

export function prototypeRepeats(ids: Iterable<string>) {
  const groups = relationships.repeats.filter(
    (group) => !group.some((id) => TEST_GROUP.includes(id))
  );
  return indexRepeats([...groups, TEST_GROUP], ids);
}

export function formatDate(id: string, month: "long" | "short" = "long") {
  return new Date(id).toLocaleDateString("en-US", {
    day: "numeric",
    month,
    timeZone: "UTC",
    year: "numeric",
  });
}

export function timesAsked(count: number) {
  return count === 2 ? "Asked twice" : `Asked ${count} times`;
}
