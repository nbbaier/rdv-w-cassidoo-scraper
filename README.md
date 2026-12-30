# Cassidoo's Interview Questions Archive

A static, searchable web archive of the interview questions from Cassidy Williams' (Cassidoo) [weekly newsletter](https://buttondown.com/cassidoo/). Backlog and weekly updates are pulled from the newsletter's RSS feed and rendered as an Astro static site.

> **Status:** live at <https://cassidoo-interview-archive.nico-baier.workers.dev> since 2026-12-29. Cassidy was sent the link on 2026-12-30; the site sends `noindex` until she gives the go-ahead. See [docs/launch.md](docs/launch.md).

## How it works

- **Scraper (`scraper/`)** — fetches `https://buttondown.com/cassidoo/rss?count=N` in a single request, extracts the "Interview question of the week" segment from each item's HTML body, and writes one markdown file per issue to `src/content/questions/`. A GitHub Action (`.github/workflows/weekly-scrape.yml`) runs this every Monday to pick up the latest issue. See [docs/adr/0001-rss-only-ingestion.md](docs/adr/0001-rss-only-ingestion.md) for the design rationale.
- **Frontend (`src/`)** — Astro 7 static site with Tailwind CSS v4, loading questions via Astro Content Collections and offering client-side search/filter.
- **Enrichment (`bun run enrich`)** — independent Clef Topics + Haiku Titles pass; defaults to a dry run with reusable response checkpoints. The corpus backfill was written on 2026-12-30 at threshold 0.6 and the weekly workflow now enriches new Questions. See [operations](docs/enrichment.md) and the [review packet](docs/research/enrichment-dry-run/review-packet.md).
- **Deploy** — Cloudflare Workers static assets. `.github/workflows/deploy.yml` publishes every change to `main`, including the weekly scrape commit.

## Quick start

Requires [Bun](https://bun.com/).

```bash
bun install
bun run scrape    # populate src/content/questions/ from the RSS feed
bun run dev       # local dev server
bun run build     # build static site into dist/
```

## Contributing & agent guidance

Conventions, command reference, and architecture details live in [AGENTS.md](./AGENTS.md).
