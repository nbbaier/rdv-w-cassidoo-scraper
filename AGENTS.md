# Agent Guidelines

Source of truth for any agent working in this repo.

## Project Overview

A static web archive of interview questions from Cassidy Williams' (Cassidoo) weekly newsletter — a public, read-only archive, not a practice platform or product (see [GLOSSARY.md](./GLOSSARY.md) for identity and terms, [docs/launch.md](docs/launch.md) for the launch plan). Two parts:

1. **Scraper** (`scraper/`): pulls newsletter content from Buttondown's RSS feed and writes one markdown file per issue.
2. **Enrichment** (`scraper/enrich.ts`): a separate pass that adds a Title and Topics to questions that lack them.
3. **Frontend** (`src/`): Astro static site that lists and renders the questions.

The site is live at <https://cassidoo-interview-archive.nico-baier.workers.dev>. **A push to `main` deploys it** (see **Automation**).

## Runtime & Package Manager

This project exclusively uses **Bun** (not Node.js, npm, or pnpm):

- Install dependencies: `bun install`
- Run scripts: `bun run <script>`
- Execute files: `bun <file.ts>`
- Bun loads `.env` automatically — do not import `dotenv`.

## Commands

Scripts are in `package.json`. Notes:

- `bun run scrape` fetches `COUNT=1000` RSS items by default; keep that default (see **Numbering** below).
- `COUNT=20 bun run scrape` is only safe when every item in that window already exists on disk.
- `bun run enrich` is a dry run by default: it calls the providers and caches responses but writes no question file. See [docs/enrichment.md](docs/enrichment.md) before running it in write mode.

## Code Style

Linting/formatting is handled by **Ultracite** (a Biome preset) — see `biome.jsonc`:

- Tabs for indentation, double quotes for strings.
- TypeScript with strict typing; prefer `interface` for object shapes.
- Prefer Bun-native APIs (`Bun.file`, `Bun.write`, `Bun.serve`) over Node `fs` equivalents.
- Astro components: keep logic in the frontmatter (`---`) separate from the template.
- Run `bun run fix` before committing.

## Architecture

### Scraper

Single-step pipeline driven by Buttondown's RSS feed (see [docs/adr/0001-rss-only-ingestion.md](docs/adr/0001-rss-only-ingestion.md)):

1. **`scraper/scrape.ts`**
   - Fetches `https://buttondown.com/cassidoo/rss?count=${COUNT}` (default 1000; weekly CI relies on this default).
   - Parses with `feedsmith`. Each `<item>` carries a full HTML body in `<description>`.
   - Sorts items oldest-first; assigns `number = index + 1`.
   - Skips items where `src/content/questions/{date}.md` already exists.
   - Prints a summary line at the end: `processed / written / skipped (exists) / skipped (no q) / failed`.

2. **`scraper/extract.ts`** (`extractQuestion`)
   - Wraps the description HTML in a minimal HTML doc and parses with JSDOM.
   - `wrapContentBetweenHRs`: wraps content between consecutive `<hr>` tags in `.hr-section` divs.
   - Finds the `.hr-section` whose `<h2>` contains "interview".
   - Picks the longest `<strong>` (>30 chars) as the question; falls back to plain-text-after-h2 for the loose-HTML 2017 era.
   - Walks following siblings (examples, code blocks) until the "submit your answers" / "replying to this email" sentinel, bounded by the interview section.
   - Wraps the assembled fragment in a full HTML doc, runs it through `defuddle` → markdown, then `remark-unlink` to strip outbound links.
   - Returns `{ status: "ok" | "skipped" | "failed", ... }`.

### Enrichment

`bun run enrich` (`scraper/enrich.ts`) is independent of the scraper and idempotent (ADRs [0002](docs/adr/0002-enrichment-as-separate-idempotent-pass.md) and [0003](docs/adr/0003-clef-topics-and-haiku-titles.md), amended by [0004](docs/adr/0004-persist-topic-abstentions.md); operations in [docs/enrichment.md](docs/enrichment.md)):

- Topics come from Cloudflare Clef (`@cf/cloudflare/clef`), scored against the vocabulary in `src/topics.ts` and kept at or above a threshold (0.6 in production). Titles come from Claude Haiku 5.5 (`claude-haiku-5-5`). Both are direct HTTP requests, with no provider SDK.
- It fills a missing `title` or `topics` field and never replaces an existing one or touches the body. To change a title, edit it; deleting it only makes the next run write a new one.
- Both fields stay optional. A successful score with no Topic above the threshold writes `topics: []` and stays untagged. Missing `topics` means pending; an empty array is completed and is never rescored, even with a cold response cache. Provider failures leave the field missing for a later retry. The UI handles missing titles and missing/empty topics.
- Responses are cached under `.cache/enrichment/responses`, keyed by the body, the prompt and the Topic definitions. Changing a definition in `src/topics.ts` therefore invalidates every cached score. Definitions are frozen unless deliberately revised. Stored Topics (including `[]`) are preserved across threshold, vocabulary, model, and body changes; reclassification requires an explicit reviewed migration, not automatic weekly rescoring.
- Credentials: `ANTHROPIC_API_KEY`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, from `.env` locally and Actions secrets in CI. Never print them.

### Frontend

- **Framework**: Astro 7 (static site generation), deployed as Cloudflare Workers static assets (`wrangler.jsonc`).
- **Markdown**: Astro 7 processes Markdown with Sätteri, not remark. Plugins are Sätteri mdast plugins set in `astro.config.mjs`; `markdown.remarkPlugins` throws. (The scraper's own use of `remark` is unrelated.)
- **Display fixes happen at render time**: `src/lib/strip-lead-in.ts` drops the newsletter's lead-in from question pages and `src/lib/excerpt.ts` produces the plain text for card excerpts, page descriptions and the search index. Stored question bodies stay as extracted, aside from the hand-written and hand-corrected exceptions listed below.
   - `excerpt.ts` parses the body with Sätteri directly, outside the `astro.config.mjs` pipeline, with GFM on and smart punctuation off.
   - `satteri` is pinned in `package.json` to the version Astro resolves. Bump it together with Astro: a mismatch installs two copies, and pages and previews then parse differently with no build error.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`; global styles in `src/styles/global.css`.
- **Look**: a sketchbook. Graph-paper page, taped pastel notes for cards and question pages, a hand-lettered masthead with an envelope illustration.
   - Most of it is plain CSS in `global.css`, written against named classes: `.sketch-control` for inputs and buttons, `.question-card*` for the cards, `.question-sheet` for a question page, and `.archive > header` and `.archive > footer` for the masthead and footer. The markup keeps Tailwind utilities mostly for layout (flex, gaps, sizes). Give a new control the look by adding `.sketch-control`, not by styling `input` or `button` globally.
   - Colours are custom properties set on `body`: `--paper`, `--ink`, `--muted`, `--highlight`, `--surface`. A note's colour is `--tint`, one of four, chosen by card position (`nth-child`) on the list and by `data-note` on a question page.
   - Question-page styles that are not shared with the cards live in `<style>` blocks in `src/pages/questions/[slug].astro`. The 404 page's styles are in its own `<style>` block.
   - Title sizes: a card title is 20px; the question page title scales from 20px on phones to 26px on desktop. The page title must never be smaller than the card title.
   - The masthead subtitle and the footer both say the archive is unofficial. Keep that visible at the top of every page.
   - There is no dark mode yet ([issue #40](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/40)). The `@custom-variant dark` line and the `.dark` variables in `global.css` predate the redesign, and nothing sets the class.
- **Fonts**: Caveat Brush (masthead) and Figtree Variable (everything else), self-hosted from the `@fontsource/caveat-brush` and `@fontsource-variable/figtree` packages. `src/styles/fonts.css` declares the faces with `font-display: optional` instead of importing the packages' CSS, which uses `swap` and made the text visibly change font on load ([issue #39](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/39)). `Layout.astro` preloads the two Latin files; keep both in step if a font changes. On a slow first visit a page may keep the fallback fonts until the next page view. The site makes no request to Google Fonts.
- **Social preview**: `public/og.png` is one image shared by every page, captured from `docs/social-preview.html` at 1200 × 630. That file reads the fonts from `node_modules` and the envelope from `src/assets/`, so run `bun install` first. Update it when the masthead changes.
- **Content**: Astro Content Collections, loaded from `src/content/questions/*.md`.
   - Schema (`src/content.config.ts`): `{ url: string, date: Date, number: number, title?: string, topics?: TopicId[] }`. A title is 1 to 60 characters; topics are 0 to 3 unique ids from `src/topics.ts` (`[]` records completed abstention). `number` is no longer shown anywhere; the date is the public identity.
   - Files are named by date (`YYYY-MM-DD.md`); Astro derives slugs from filenames.
- **Repeats**: `src/content/question-relationships.json` lists groups of Questions that ask for the same computation (see [GLOSSARY.md](./GLOSSARY.md)), by date. A person approves every group.
   - `src/lib/repeats.ts` checks the groups. An unknown date, a duplicate, a Question in two groups or a group of one fails the build, and so blocks the deploy.
   - A question page shows the rest of its group as notes below the sheet (`RepeatNotes.astro`). On the list, every Question in a group except the first gets an "Asked before" stamp.
   - Do not delete or rename a Question file that the JSON refers to without updating the JSON.
- **Icons**: `astro-icon` with `@iconify-json/lucide`.

### File Structure

```
scraper/
  ├── scrape.ts        # RSS fetch + driver loop
  ├── extract.ts       # extractQuestion + HTML→markdown plumbing
  ├── enrich.ts        # enrichment driver (Topics + Titles)
  ├── enrichment-*.ts  # provider requests, frontmatter edits, report
  └── evaluation/      # the model comparison behind ADR 0003 (historical)
src/
  ├── content/
  │   ├── question-relationships.json # approved Repeat groups
  │   └── questions/   # Generated markdown (one file per newsletter)
  ├── content.config.ts
  ├── topics.ts                # Topic vocabulary and definitions, shared with the schema
  ├── lib/                     # excerpt, lead-in removal, Repeat groups, Topic display names (+ tests)
  ├── pages/
  │   ├── index.astro
  │   ├── 404.astro
  │   ├── search.json.ts
  │   └── questions/[slug].astro
  ├── layouts/Layout.astro     # head tags, masthead, footer
  ├── assets/envelope.svg      # masthead illustration, also used by the social preview
  ├── components/
  │   ├── QuestionsApp.astro   # list, search, filters, and the script that redraws the list
  │   ├── QuestionCard.astro   # the one copy of the card markup (list + script template)
  │   ├── RepeatNotes.astro    # other times a Question was asked, on its page
  │   └── PageNavigation.astro # page controls, rendered above and below the list
  └── styles/
      ├── fonts.css            # @font-face rules, imported by global.css
      └── global.css           # theme and nearly all of the site's look
public/
  ├── _headers                 # noindex (remove that rule only after the announcement, issue #25) and /_astro/ caching
  ├── favicon.svg, apple-touch-icon.png
  └── og.png                   # social preview image
docs/
  ├── adr/               # Architectural decisions (start at 0001)
  ├── agents/            # Agent skill configuration (issue tracker, triage labels, domain docs)
  ├── social-preview.html # Source of public/og.png
  ├── enrichment.md      # Enrichment operations
  └── launch.md          # Launch plan and post-launch queue
GLOSSARY.md              # Domain glossary — project identity and canonical terms
```

## Automation

`.github/workflows/weekly-scrape.yml`:

- Runs every Monday at 12:00 UTC (and on `workflow_dispatch`).
- Steps: checkout → setup Bun → `bun install` → `bun run scrape` (uses the default `COUNT=1000`) → `bun run enrich` in write mode → commit any new or changed files in `src/content/questions/`.
- The enrichment step runs only when the repository variable `ENRICHMENT_ENABLED` is `true`, takes its threshold from `ENRICHMENT_TOPIC_THRESHOLD`, and is `continue-on-error`: if it fails, the new question still publishes with whatever metadata succeeded, and the run's `enrichment-report` artifact says why. Every weekly run retries missing fields across the archive; stored empty Topics are complete and do not depend on response-cache retention.

`.github/workflows/ci.yml`:

- Runs on every pull request, push to `main`, and `workflow_dispatch` (Weekly Scrape commits use `GITHUB_TOKEN`, so they do not trigger it). Does not gate `deploy.yml`.
- Steps: `bun run check`, `bun run check:astro`, `bun test`, `bun run build` + Question attribution check, and an offline `lychee` link check (including heading fragments) over root `*.md`, `docs/**/*.md`, and `scraper/**/*.md`.

`.github/workflows/deploy.yml`:

- Runs on every push to `main`, after each Weekly Scrape run (a commit made by that workflow does not start a `push` run), and on `workflow_dispatch`.
- Steps: build → check that every question page links to `buttondown.com/cassidoo` (the build fails without it) → `wrangler deploy`.
- Before pushing to `main`, run the checks in **Testing & Validation**. After a deploy, allow up to a minute before checking the live site.

## Important Implementation Details

- **Re-scraping**: `scraper/scrape.ts` skips files that already exist. To re-extract an issue, delete the corresponding `src/content/questions/{date}.md` first.
- **Six hand-written question files — do NOT delete**: `2017-10-01`, `2017-10-09`, `2017-10-16`, `2017-10-23`, `2018-01-22`, `2018-07-16`. Buttondown's RSS HTML for these issues closes wrapper `<div>`s before the answer's `<pre>` block, splitting the interview section across DOM levels; `extractQuestion` sees only the answer intro and misclassifies them as `answers-only`. The delete-to-rescrape contract does not hold for them — a re-scrape skips them again instead of regenerating. Full diagnosis and durable-fix options: [issue #17](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/17).
- **Hand-corrected question files — do NOT delete**: The extractor gets the text of these issues wrong or incomplete (or keeps unwanted escapes/sponsor copy), so a re-scrape would bring the old text back:
   - [issue #26](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/26): `2017-09-10`, `2017-12-18`, `2018-06-12`, `2019-01-07`, `2020-03-31`.
   - [issue #43](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/43): `2018-06-25`, `2018-12-03`, `2018-12-18`, `2021-10-04`.
   - [issue #50](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/50): `2020-02-24`, `2020-10-19`, `2021-09-20`, `2022-10-24`, `2022-10-31`, `2022-11-28`, `2023-02-20`, `2024-05-06`, `2025-07-14`, `2025-10-13`.
   - [issue #53](https://github.com/nbbaier/rdv-w-cassidoo-scraper/issues/53) (sponsor text removed: opening credit lines and trailing blurbs): `2021-04-19`, `2021-04-26`, `2021-07-12`, `2021-07-26`, `2021-08-23`, `2021-11-01`, `2021-11-15`, `2021-12-13`, `2021-12-20`, `2022-01-10`, `2022-01-17`, `2022-01-31`, `2022-02-07`, `2022-04-04`, `2022-04-18`, `2022-08-29`. A newly scraped issue with a sponsor keeps its sponsor text until it is removed by hand.
- **Numbering**: `number` is a synthetic ordinal — index of the item in the oldest-first sort across all items the feed returned. This is why CI uses the default `COUNT=1000`: if the feed window doesn't cover the entire archive, new issues are numbered relative to the window (e.g. `20`) instead of continuing the global sequence (e.g. `458`).
- **Date format**: ISO 8601 `YYYY-MM-DD`, derived from the RSS `<pubDate>`.
- **Key dependencies**:
   - `feedsmith` — RSS parser
   - `jsdom` — DOM for each item's description HTML
   - `defuddle` — HTML → Markdown
   - `remark` / `remark-unlink` — markdown post-processing

## Testing & Validation

Run all of these before committing a change that a push would deploy:

- `bun test`: unit tests beside the code (`scraper/enrich.test.ts`, `scraper/evaluation/core.test.ts`, `src/lib/*.test.ts`). There are none for `scraper/extract.ts` yet.
- `bun run check` (Ultracite/Biome) and `bun run check:astro` (content schema + TypeScript).
- `bun run build`.

`.github/workflows/ci.yml` runs these checks automatically (see **Automation** above).

After `bun run scrape`, also read the summary line it prints (a non-zero "failed" count generally means an issue without an interview segment, not a parser regression — but worth verifying).

## Agent skills

### Issue tracker

Issues live in this repo's GitHub Issues (`nbbaier/rdv-w-cassidoo-scraper`); external PRs are not a triage surface. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the default triage label vocabulary (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Learned User Preferences

- Do not use TypeScript type syntax in Astro `is:inline` scripts; use JSDoc casts instead.
