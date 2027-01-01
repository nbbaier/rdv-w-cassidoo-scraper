# Cassidoo Interview Questions Archive

A public, read-only web archive of the weekly interview questions from Cassidy Williams' (Cassidoo) newsletter. It exists to be the best way to browse and search those questions; it is not a practice platform, community, or product.

## Language

**Issue**:
One edition of the Cassidoo newsletter, identified by its publication date and canonical newsletter URL. The URL's date can differ from the publication date.
_Avoid_: post, article, email

**Question**:
The "interview question of the week" segment extracted from an Issue — the prompt plus its examples. Exactly one per Issue (when present).
_Avoid_: problem, challenge, exercise

**Repeat**:
A **Question** that asks for the same computation as an earlier **Question**, even when the wording or story changes. All Questions that ask for the same computation form one group.

**Variant**:
A **Question** closely related to another **Question** that changes what the solver must implement. Sharing a **Topic** or a possible algorithm alone is insufficient. A Variant of one **Question** is a Variant of all its **Repeats**.

**Answers-only Issue**:
An Issue containing only answers to a previous Question and no new one. No genuine example is currently known — the six Issues once believed to be answers-only all contained Questions.

**Title**:
A short human-written-quality summary of a Question, added during Enrichment (not present in the newsletter itself).

**Topic**:
A descriptor of a subject or data structure central to a Question, or an algorithmic technique explicitly requested or central rather than merely one possible solution (e.g. strings, recursion). Drawn from a controlled vocabulary and assigned during Enrichment; a Question may have up to three Topics or none when confidence is low.
Stored states: missing `topics` means pending enrichment; `topics: []` means successfully scored with no Topic accepted. An existing Topic array, including `[]`, is preserved until a deliberate reviewed migration.
_Avoid_: tag, category, label

**Number**:
A synthetic ordinal assigned by the scraper based on feed order — an internal sort key only, never shown in the UI. A Question's public identity is its date.

**Enrichment**:
The pipeline step that adds Title and Topics to a freshly scraped Question.
