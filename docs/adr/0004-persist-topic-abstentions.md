---
status: accepted
---

# Persist successful Topic abstentions in Question frontmatter

On 2026-12-30, the maintainer approved recording successful zero-Topic results as `topics: []` to address [issue #33](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/33). A cold weekly response cache had caused old untagged Questions to be rescored; provider drift then assigned Topics that had not been reviewed.

This amends ADRs [0002](0002-enrichment-as-separate-idempotent-pass.md) and [0003](0003-clef-topics-and-haiku-titles.md). Missing Topics mean pending enrichment; an empty Topic array means completed enrichment with no accepted Topic. Both render without Topic chips. The Question file is the source of truth; the response cache is an optimization.

## Consequences

- Successful scoring writes zero to three unique vocabulary IDs. Failed scoring leaves Topics missing, so the independent weekly pass can retry after outages without blocking publication. Titles succeed or fail independently.
- Preserve every existing `title` and `topics`, including `topics: []`, and preserve Question bodies byte for byte. Invalid existing metadata remains a manual review case.
- Threshold, vocabulary, prompt, model, and body changes never automatically reopen completed Topic fields. Reclassification requires a deliberate dry run, review, and approved migration. Threshold changes reuse available scores; vocabulary changes invalidate response cache entries. Definitions are frozen for this change.
- Transition existing missing fields only from reviewed successful abstentions with matching bodies, with a separately approved frontmatter-only patch. Deploy the transition with this behavior change; code alone does not protect legacy missing fields.
- Keep scanning the archive weekly so failed fields can recover. Restricting enrichment to newly added files would lose that retry behavior. Durable response storage would add infrastructure while leaving completion dependent on cache availability.

See [operations](../enrichment.md) for the review and reclassification procedure.
