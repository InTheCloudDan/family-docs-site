# Prompt: ClanCal Docs Site Validation

## Goal

As a **brand-new ClanCal user**, validate every page of the docs site at `localhost:3001` against the actual running application. Find gaps, inaccuracies, confusing language, broken links, missing features, and anything that would trip up a real user following these docs. Do NOT read the codebase — only interact with the app through the browser, exactly like a real user would.

## Prerequisites

- Docs site already running at `localhost:3001`
- No other ClanCal stacks running (check with `docker ps`)
- Working directory: `web-backend/`

## Phase 1: Stand up a fresh, isolated backend

```bash
make stack-up STACK_OFFSET=200
```

This starts a fully isolated stack on port 8300 with its own database, redis, etc. The entrypoint automatically runs migrations, creates an admin user, and seeds test data. Wait for it to finish — confirm with:

```bash
# Watch for "Starting ASGI/Daphne" in the logs
docker compose -p clancal-stack-200 -f docker-compose.local.yml logs web -f
```

Then verify:
```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:8300/  # Should be 302 (redirect to login)
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/  # Should be 200
```

**Do NOT** register through the app yet — do that as part of validation in Phase 2.

## Phase 2: Page-by-page validation

### Method

For every docs page:
1. Open the docs page at `localhost:3001/<path>` and read what it claims
2. Open the corresponding area in the app at `localhost:8300` and compare
3. Log discrepancies with: page URL, severity, and description

### What to check on every page

| Check | Question |
|-------|----------|
| **Accuracy** | Do the described features/flows actually exist? |
| **Screenshots** | Do they match the current UI? Are they outdated or missing? |
| **Navigation** | Can I follow the steps and reach the right place? |
| **Terminology** | Do docs labels match the app's actual button/menu text? |
| **Completeness** | Are there app features visible that docs don't mention? |
| **Links** | Do internal doc links and external links work? |
| **Clarity** | As a new user, is anything confusing or ambiguous? |

### Validation order

Start by **registering a fresh account** through the signup page — this validates the Getting Started docs simultaneously. Then work through sections in order:

1. **Home** — `/`
2. **Getting Started** (4 pages) — Register through the app while validating
   - `/getting-started/download-and-sign-in`
   - `/getting-started/create-or-join-a-family`
   - `/getting-started/invite-your-people`
   - `/getting-started/connect-a-calendar`
3. **Calendar** (6 pages) — `/calendar/*`
4. **Events** (3 pages) — `/events/*`
5. **Sync** (6 pages) — `/sync/*`
6. **Feed & Highlights** (3 pages) — `/feed/*`
7. **Family** (5 pages) — `/family/*`
8. **Groceries** (5 pages) — `/groceries/*`
9. **Recipes & Meals** (4 pages) — `/recipes/*`, `/meals/*`
10. **Trips** (8 pages) — `/trips/*`
11. **Households** (8 pages) — `/household-management/*`
12. **Account & Settings** (6 pages) — `/account/*`
13. **Troubleshooting** (6 pages) — `/troubleshooting/*`
14. **Policies** (2 pages) — `/faq`, `/privacy`
15. **Updates** (1 page) — `/updates`

### Tips for efficient validation

- Use Playwright's `browser_snapshot` to read page structure — it's faster than screenshots for comparing text/labels
- Open a second browser tab for the app so you can switch back and forth
- When a docs page is clearly a stub (identical boilerplate, no feature-specific content), note it as a stub and move on — don't spend time trying to validate generic instructions
- Check the app's user dropdown menu and navigation to discover features the docs might have missed
- Try navigating to feature URLs directly (e.g., `/trips/`, `/households/`, `/recipes/`, `/meals/`) to see if they're accessible or feature-gated

## Phase 3: Compile the report

After validating all pages, write a single markdown report to `docs-site/DOCS-VALIDATION-REPORT.md` organized by severity:

| Severity | Definition |
|----------|-----------|
| **Critical** | Docs describe features that don't exist, or steps that lead to errors |
| **Inaccurate** | Screenshots, labels, or flows that don't match the current app |
| **Missing** | App features visible in the UI that docs don't mention |
| **Confusing** | Language or instructions that would confuse a new user |
| **Minor** | Typos, broken links, inconsistent terminology, formatting |

Each finding should include:
- The specific docs page URL
- The severity level
- A clear description of the discrepancy
- What the docs say vs what the app actually shows (where applicable)

End the report with a prioritized recommendations section.

## Phase 4: Teardown

```bash
make stack-down STACK_OFFSET=200
```

Confirm cleanup:
```bash
docker ps --filter name=clancal-stack-200  # Should return nothing
```
