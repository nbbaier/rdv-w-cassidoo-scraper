/**
 * Index Repeat groups by Question date. Every member maps to its whole group,
 * oldest first. Bad data throws, which stops the build before a broken link
 * can be published.
 */
export function indexRepeats(
  groups: readonly (readonly string[])[],
  questionIds: Iterable<string>
): Map<string, string[]> {
  const known = new Set(questionIds);
  const index = new Map<string, string[]>();

  for (const group of groups) {
    const label = `Repeat group [${group.join(", ")}]`;
    if (group.length < 2) {
      throw new Error(`${label} needs at least two Questions`);
    }
    if (new Set(group).size !== group.length) {
      throw new Error(`${label} lists the same Question twice`);
    }
    // ISO dates sort chronologically as text.
    const sorted = group.toSorted();
    for (const id of sorted) {
      if (!known.has(id)) {
        throw new Error(`${label} refers to an unknown Question: ${id}`);
      }
      if (index.has(id)) {
        throw new Error(`${id} is in more than one Repeat group`);
      }
      index.set(id, sorted);
    }
  }

  return index;
}
