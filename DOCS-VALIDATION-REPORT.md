# ClanCal Docs Site Validation Report

**Date:** 2026-02-27
**Docs URL:** `http://localhost:3001`
**App URL:** `http://localhost:8300`
**Stack:** `clancal-stack-200` (port offset 200)
**Validator accounts:** `testvalidator@example.com` (fresh signup), `testuser10` (seeded), `admin` (superuser)

---

## Executive Summary

| Severity | Count |
|----------|-------|
| Critical | 1 |
| Inaccurate | 5 |
| Missing | 3 |
| Confusing | 4 |
| Minor | 4 |
| **Total** | **17** |

**Pages audited:** 73 doc files + 1 blog post + sidebar config
**Validation method:** Browser automation against a fresh isolated stack, comparing every docs claim against the actual running app.
**Prior report findings resolved:** All 38 former stub pages have been replaced with feature-specific content. Sidebar coverage is 73/73.

---

## Critical (1)

### C-1: Updates/blog index page returns 404

- **Page:** Nav bar > More > Updates (`/updates/`)
- **Description:** Clicking "Updates" in the top-nav "More" dropdown navigates to `/updates/`, which returns a **Page Not Found** error. Individual blog posts (e.g., `/updates/welcome`) render fine, but the index/listing page is broken.
- **Impact:** Users clicking the only visible "Updates" link in the navigation hit a dead end. This is the first impression for anyone checking for product news.
- **Fix:** Either add blog posts so the index renders (Docusaurus requires at least one published, non-future-dated post to render the index), or verify the blog build is producing an index page. The single existing post (`2026-02-27-welcome.md`) is dated today — check if it needs to be backdated for the index to render.

---

## Inaccurate (5)

### I-1: Getting Started claims "quick family setup" after signup — app goes straight to Events

- **Page:** `/getting-started/download-and-sign-in`
- **Docs say:** "Land in the quick family setup"
- **App actually does:** After signing up, the user is redirected to `/events/` (the Events list page). There is no onboarding wizard or setup flow.
- **Recommendation:** Change wording to "You'll land on the Events page" or similar. If a setup wizard is planned, note it as coming soon.

### I-2: Getting Started references `clancal.com/download` — no such URL exists in the web app

- **Page:** `/getting-started/download-and-sign-in`
- **Docs say:** "Go to clancal.com/download and install ClanCal for iPhone or Android."
- **Issue:** This URL is for the mobile app stores. The web signup lives at `/accounts/signup/`. The docs never mention the web signup URL or describe its fields (First Name, Last Name, Phone, Family Name, Family Join Key).
- **Recommendation:** Add a "Web" section describing the web signup form and its fields, especially the "Create a new family group" checkbox and the Family Join Key option.

### I-3: Navigation description doesn't account for feature-gated items

- **Pages:** `/` (home), multiple section overviews
- **Docs describe:** Top navigation as including Trips and Recipes as standard items, Family dropdown as containing both Groceries and Households.
- **App actually shows (default new user):** Top nav = Feed, Events, Family (Groceries only). Trips, Recipes, and Households only appear when their respective features are enabled in Family Settings.
- **Impact:** A new user following the docs will look for nav items that don't exist and think the app is broken.
- **Recommendation:** Add a callout on each feature-gated section's overview page: "Don't see [feature] in your navigation? A family admin needs to enable it in Family Management > Family Settings > Features."

### I-4: Meals docs describe standalone access but meals live inside Trips only

- **Pages:** `/meals/overview`, `/meals/meal-plans`
- **Docs say:** "Trip > Meals tab > Create Meal Plan" (correct path) but the Meals section exists as a standalone sidebar category with its own overview page, implying it's an independent feature.
- **App shows:** `/meals/` returns HTTP 404. Meals can only be accessed within a Trip.
- **Recommendation:** Add a clear note at the top of both Meals pages: "Meal plans are part of a Trip. Open a trip first, then tap the Meals tab." Consider nesting Meals docs under Trips in the sidebar.

### I-5: Sidebar label "Calendar & Events" doesn't match the app's distinct sections

- **Page:** Docs sidebar
- **Docs sidebar shows:** "Calendar & Events" as a single combined section containing Calendar pages, Events pages, and Sync pages.
- **App shows:** "Events" and "Calendar View" as separate navigation targets. The Events page is the main landing (`/events/`), and Calendar View is a button on the Events page linking to `/calendars/`.
- **Recommendation:** Either split into separate sidebar sections or add a note explaining that Calendar View is accessed from the Events page.

---

## Missing (3)

### ~~M-1: Digital Frames feature is not documented~~ — **Intentionally excluded**

- **App location:** User menu > Digital Frames (`/frames/`)
- **Status:** Digital Frames is an early/internal feature and should **not** be documented at this time. No action needed.

### M-2: CSV import column format is not documented

- **Page:** `/events/import-from-csv`
- **Description:** The page explains how to upload a CSV but doesn't specify expected column headers, data formats, or provide an example template. (Carried over from previous report.)
- **Recommendation:** Add expected headers, example rows, and a downloadable template.

### M-3: Event participants feature is not documented

- **Pages:** Create/Edit Event
- **Description:** The event form supports selecting participants, but no docs page explains what participants do or how they relate to Event Audience and Invitations. (Carried over from previous report.)
- **Recommendation:** Document the participants feature and cross-link to visibility/invitation docs.

### M-4: Web signup form fields not documented for web users

- **Page:** `/getting-started/download-and-sign-in`
- **Description:** The web signup form includes fields not mentioned in docs: First Name, Last Name, Phone Number (optional), Password + Confirm Password, "Create a new family group" checkbox with Family Name, and Family Join Key (optional). The docs only describe the mobile flow.
- **Recommendation:** Add a "Signing up on the web" subsection documenting these fields and the family creation/joining toggle.

---

## Confusing (4)

### CF-1: Feature enablement path is unclear for all gated features

- **Pages:** `/household-management`, `/trips/overview`, `/recipes/overview`, `/meals/overview`
- **Description:** When a feature is disabled, the app redirects to the Dashboard with a yellow banner: "The [feature] feature is not enabled for your family. Contact your family admin to enable it." But the docs don't explain the actual enablement path.
- **Actual path:** Family Management > Family Settings > Features > toggle the feature on.
- **Recommendation:** Add a consistent "How to enable" callout on each gated feature's overview page with the exact navigation path for family admins.

### CF-2: Weekend highlights page says "not available" but is still in sidebar

- **Page:** `/feed/weekend-highlights`
- **Description:** The page title implies the feature exists, but the content says it's not available in the web app. (Carried over from previous report.)
- **Recommendation:** Remove from sidebar or rename to "Weekend Highlights (mobile only)".

### CF-3: Home page "Where to start" section directs to "Calendar overview" but there's no standalone Calendar section in nav

- **Page:** `/` (home)
- **Docs say:** "Working on scheduling? Jump to the Calendar overview."
- **Issue:** The Calendar overview is nested under "Calendar & Events" in the sidebar, but in the app there's no "Calendar" nav item — it's a view toggle on the Events page. A new user may look for a "Calendar" button in the nav and not find it.
- **Recommendation:** Rephrase to "Working on scheduling? See how the Calendar View works" and link to the correct page.

### CF-4: Docs reference `app.clancal.com` in Download and sign in, but the URL is never used in the web app

- **Page:** `/getting-started/download-and-sign-in`
- **Docs say:** "Web: app.clancal.com"
- **Issue:** The actual web app runs at `clancal.com` (or `localhost:8300` in dev). The `app.` subdomain doesn't appear anywhere in the running application.
- **Recommendation:** Verify the production URL and update accordingly.

---

## Minor (4)

### m-1: Support contact wording is inconsistent

- **Pages:** Multiple (varies by section)
- **Description:** Some pages say "email support@clancal.com" while others say "reach out" without a specific contact method. (Carried over from previous report.)
- **Recommendation:** Standardize on one CTA across all pages.

### m-2: Screenshot audit needed

- **Pages:** Multiple
- **Description:** Docs use a mix of web screenshots and iOS product photos. Some may drift from the current UI over time. (Carried over from previous report.)
- **Recommendation:** Periodically verify screenshots match the current UI.

### m-3: FAQ page is minimal (3 questions only)

- **Page:** `/faq`
- **Description:** The FAQ page answers only 3 questions. Most topics are covered in detail by their respective docs pages, making this page feel incomplete.
- **Recommendation:** Either expand with common user questions or remove and rely on the search + section-specific docs.

### m-4: Privacy page references external canonical policy but doesn't link to it

- **Page:** `/privacy`
- **Description:** The page says it's a plain-language summary and references "the full policy on clancal.com" but may not include a direct clickable link.
- **Recommendation:** Ensure the link to the full privacy policy is present and works.

---

## Summary by Section

| Section | Pages | Findings | Status |
|---------|-------|----------|--------|
| Home + Dashboard | 2 | I-3, CF-3 | Needs nav description update |
| Getting Started | 4 | I-1, I-2, CF-4, M-4 | Web signup flow not documented |
| Calendar & Events (sidebar) | 6+8 | I-5, M-2, M-3 | Sidebar grouping confusing |
| Sync | 6 | — | Accurate and substantive |
| Feed | 3 | CF-2 | Weekend highlights stub |
| Family | 5 | — | Accurate and substantive |
| Groceries | 5 | — | Accurate and substantive |
| Recipes | 2 | I-3 | Feature-gating not noted |
| Meals | 2 | I-4 | No standalone URL, nested in Trips |
| Trips | 8 | CF-1 | Feature-gating not noted |
| Household Management | 8 | CF-1 | Feature-gating not noted |
| Account & Settings | 6 | — | Accurate and substantive |
| Troubleshooting | 6 | — | Accurate and substantive |
| Policies (FAQ + Privacy) | 2 | m-3, m-4 | Minimal content |
| Updates (blog) | 1 | C-1 | Index page 404 |

---

## Prioritized Recommendations

### Priority 1 — Fix broken navigation (C-1)
Fix the Updates blog index at `/updates/` so users clicking "Updates" in the nav don't hit a 404.

### Priority 2 — Document feature enablement (I-3, CF-1)
Add a consistent callout on every feature-gated section explaining how family admins enable Trips, Households, Recipes, and Meals. The actual path is: **User menu > Family Management > Family Settings > Features**.

### Priority 3 — Fix Getting Started for web users (I-1, I-2, M-4, CF-4)
The Getting Started section is written entirely for mobile. Add web-specific instructions covering the signup form, the post-signup landing page (Events, not a setup wizard), and the correct web URL.

### Priority 4 — Clarify Meals access (I-4)
Move Meals docs under Trips in the sidebar, or add a prominent callout that Meals are accessed within a Trip (no standalone URL).

### Priority 5 — Document CSV format and Participants (M-2, M-3)
Add expected CSV column headers/example template. Document the Participants feature on events.

### Priority 6 — Clean up minor inconsistencies (m-1 through m-4)
Standardize support CTAs, audit screenshots, expand or remove the FAQ page, and add a link to the full privacy policy.
