---
status: accepted
---

# Persist successful Topic abstentions in Question frontmatter

On 2026-12-30, the maintainer approved recording successful zero-Topic results as `topics: []` to address [issue #33](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/33). A cold weekly response cache had caused old untagged Questions to be rescored; provider drift then assigned Topics that had not been reviewed.

This amends ADRs [0002](0002-enrichment-as-separate-idempotent-pass.md) and [0003](0003-clef-topics-and-haiku-titles.md). Missing Topics mean pending enrichment; an empty Topic array means completed enrichment with no accepted Topic. Both render without Topic chips. The Question file is the source of truth; the response cache is an optimization.

## Consequences

- Successful scoring writes zero to three unique vocabulary IDs. Failed scoring leaves Topics missing, so the independent weekly pass can retry after outages without blocking publication. Titles succeed or fail independently.
- Preserve every existing `title` and `topics`, including `topics: []`, and preserve Question bodies byte for byte. Invalid existing metadata remains a manual review case.
- Threshold, vocabulary, prompt, model, and body changes never automatically reopen completed Topic fields. Reclassification requires a deliberate dry run, review, and approved migration. Threshold changes reuse available scores; vocabulary changes invalidate response cache entries. This change preserved all definitions, policy text, and the vocabulary revision.
- The approved initial transition added empty Topic arrays to 36 Questions alongside this code: 34 matched reviewed successful abstentions and body hashes, and 2017-12-18 and 2019-01-07 were explicit maintainer-approved exceptions after the #26 body corrections. The existing manually assigned Topic on 2020-03-31 was preserved. No bodies or existing metadata were changed by the transition, and it required no new inference.
- Keep scanning the archive weekly so failed fields can recover. Restricting enrichment to newly added files would lose that retry behavior. Durable response storage would add infrastructure while leaving completion dependent on cache availability.

See [operations](../enrichment.md) for the review and reclassification procedure.
