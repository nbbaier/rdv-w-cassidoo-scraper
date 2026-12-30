/**
 * Display names for Topic ids. The ids in src/topics.ts stay the stored and
 * filterable form; this only changes what a reader sees.
 */
const OVERRIDES: Record<string, string> = {
  "dates-times": "Dates & times",
  "stacks-queues": "Stacks & queues",
};

export function topicLabel(id: string): string {
  const override = OVERRIDES[id];
  if (override) {
    return override;
  }
  const words = id.replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
