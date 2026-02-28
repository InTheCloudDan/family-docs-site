# Algolia Crawler Setup (ClanCal Docs)

This docs site uses **Docusaurus + DocSearch UI**, with indexing populated by the **Algolia Crawler**.

## Index + keys

1. Create an index named `clancal_docs` (or update `ALGOLIA_INDEX_NAME` if you prefer another name).
2. Create a **search-only** API key restricted to:
   - Index: `clancal_docs`
   - Operations: search/browse only (no write)
3. Configure the docs frontend via environment variables:
   - `ALGOLIA_APP_ID`
   - `ALGOLIA_INDEX_NAME` (default: `clancal_docs`)
   - `ALGOLIA_SEARCH_API_KEY` (search-only key)

Never put Algolia admin keys in the repo.

## Crawler configuration

Recommended inputs:
- **Start URL:** `https://docs.clancal.com/`
- **Sitemap:** `https://docs.clancal.com/sitemap.xml`

Recommended extraction strategy:
- Index headings hierarchy (`h1`..`h4`) + main article content
- Exclude global navbar/footer boilerplate

## Recrawl guidance

Suggested cadence:
- Daily crawl, plus a manual recrawl after major docs updates

Acceptance checks:
- Search returns results for: “Shop mode”, “Weekend highlights”, “Connect a calendar”, “Maintenance”.

