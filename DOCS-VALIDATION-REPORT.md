# ClanCal Docs Site Validation Report

**Date:** 2026-02-28
**Docs URL:** `http://localhost:3001`
**App URL:** `http://localhost:8300`
**Stack:** `clancal-stack-200` (port offset 200)
**Validator account:** `testvalidator@example.com` (fresh signup, no seeded data)

---

## Executive Summary

| Severity | Count |
|----------|-------|
| Critical | 2 |
| Inaccurate | 7 |
| Missing | 4 |
| Confusing | 5 |
| Minor | 5 |
| **Total** | **23** |

**Pages audited:** 69 doc pages + 1 blog index + sidebar/navbar structure
**Validation method:** Browser automation (Playwright) against a fresh isolated stack. Registered a new account, enabled all feature flags, and compared every docs page claim against the running app.
**Prior report status:** Previous report (2026-02-27) identified 17 findings. This run confirms 11 carry over (some worsened), resolves 2 (I-1 fixed: "Land on the Events page" wording is now correct; M-2 fixed: CSV column format is now documented), and identifies 8 new issues.

---

## Critical (2)

### C-1: CSV Import page is broken — redirects to Events list

- **Page:** `/events/import-from-csv`
- **App URL:** `/events/csv/import/`
- **Description:** The "Import Events from CSV" link appears in Quick Actions on the Events page, but clicking it (or navigating directly to `/events/csv/import/`) immediately redirects to `/events/` with no import UI shown. The entire CSV import flow described in the docs is unreachable.
- **Docs say:** "Open Events. In Quick Actions, select Import Events from CSV. Choose your .csv file, then select Import Events."
- **App does:** Redirects to the Events list page. No file upload UI is shown.
- **Impact:** A user following the docs will click the link, land back on Events, and have no way to import a CSV.
- **Recommendation:** Investigate why `/events/csv/import/` redirects. If the feature is disabled or behind a flag, add a clear message. If it's a routing bug, fix the view.

### C-2: Updates/blog index page is empty

- **Page:** `/updates` (docs site top nav > More > Updates)
- **Description:** Navigating to `/updates` renders a blank Docusaurus shell — no h1, no article content, no blog post listing. The page doesn't 404, but it has zero visible content.
- **Impact:** Users clicking "Updates" in the top-nav see an empty page with just the site chrome.
- **Recommendation:** Either add blog posts so the index renders, or hide the "Updates" link from the top nav until content exists.

---

## Inaccurate (7)

### I-1: Home page nav description is incomplete and partially wrong

- **Page:** `/` (home)
- **Docs say:** "Family menu: Groceries and Households (if enabled for your family)" and "Trips and Recipes: show up in the top navigation when enabled for your family"
- **App actually shows (all features enabled):**
  - **Top-level nav items:** Feed, Events, Trips, Recipes
  - **Family dropdown:** Households, Groceries
  - **User dropdown:** Profile, Family Management, **Digital Frames**, **Invitations**, External Accounts, Notification Settings, **Billing & Subscription**, Logout
- **Issues:**
  1. Docs omit Trips and Recipes as top-level items (they appear alongside Feed/Events, not in any dropdown)
  2. Docs say user menu contains "Profile, Family Management, External Accounts, Notification Settings" — missing Digital Frames, Invitations, Billing & Subscription, and Logout
- **Recommendation:** Update the nav description to match the actual layout. List all user menu items.

### I-2: Dashboard docs omit Upcoming Trips section and Quick Actions

- **Page:** `/dashboard`
- **Docs say:** "See upcoming events at a glance. Jump into creating a new event. Find your way back to Events and Feed."
- **App actually shows:** "Welcome back, [Name]!", **Upcoming Events** section, **Upcoming Trips** section (with Plan Trip button), and **Quick Actions** (Create Event, Plan Trip, Manage Family)
- **Recommendation:** Update Dashboard docs to mention Upcoming Trips and Quick Actions.

### I-3: Event Details docs reference wrong mobile tab name

- **Page:** `/events/event-details`
- **Docs say (mobile steps):** "Open the Schedule tab."
- **Issue:** The app's mobile tab is called "Events", not "Schedule". This would confuse a mobile user looking for a tab that doesn't exist.
- **Recommendation:** Change "Schedule tab" to "Events tab".

### I-4: Calendar Management docs reference non-existent "Manage Calendars" Quick Action

- **Page:** `/account/calendar-management`
- **Docs say:** "Select Manage Calendars to review and manage..."
- **App actually shows:** Events page Quick Actions has "Quick Add Calendar", "Bulk Edit Existing Events", and "Import Events from CSV" — there is no "Manage Calendars" link. The actual calendar management page ("My Calendars") is at `/calendars/manage/` and is accessible from the Calendar View page, not from Events Quick Actions.
- **Recommendation:** Update the steps to describe the correct path: Events > Calendar View > Manage Calendars link on the Calendar View page.

### I-5: Connected Accounts page title doesn't match docs

- **Page:** `/account/devices-and-security`
- **Docs say:** "Select Connected Accounts to review and remove sign-in connections"
- **App shows:** The page at `/accounts/3rdparty/` has h1 "Account Connections" (not "Connected Accounts")
- **Recommendation:** Update docs to use "Account Connections" or note both labels.

### I-6: Notification Settings page heading doesn't match docs

- **Page:** `/account/notifications`
- **Docs say:** "select Notification Settings" and "Select Preferences"
- **App shows:** The page heading is "Notification Preferences" (h5), not "Notification Settings". There is no separate "Preferences" sub-tab — it's the main content area.
- **Recommendation:** Align terminology with what the app actually displays.

### I-7: Meals docs exist as standalone sidebar section but `/meals/` returns 404

- **Pages:** `/meals/overview`, `/meals/meal-plans`
- **Docs imply:** Meals is a standalone section (shown as a top-level sidebar category)
- **App shows:** `/meals/` returns HTTP 404. Meals can only be accessed within a Trip (Trips > [Trip] > Meals tab). The docs content itself correctly states "Meals live inside Trips" but the sidebar placement contradicts this.
- **Recommendation:** Nest Meals pages under the Trips section in the sidebar, or add clear breadcrumbs showing Trips > Meals.

---

## Missing (4)

### M-1: Digital Frames feature is not documented

- **App location:** User dropdown > Digital Frames (`/frames/`)
- **Description:** The "Digital Frames" feature has its own page (h1: "Digital Frames") and is visible to all users in the user dropdown. No docs page covers this feature.
- **Recommendation:** If this is a user-facing feature, add a docs page. If it's internal/experimental, hide it from the user dropdown or add a "coming soon" note in docs.

### M-2: Invitations dashboard is not documented

- **App location:** User dropdown > Invitations (`/users/invitations/`)
- **Description:** The Invitations page is accessible from the user dropdown menu but has no docs coverage. Users managing family invitations may not understand this page.
- **Recommendation:** Add a docs page or mention it in the Family overview docs.

### M-3: Notes feature exists but is not documented

- **App location:** `/notes/` (returns HTTP 200)
- **Description:** A Notes feature exists in the app and is accessible at `/notes/`, but it's not mentioned in any docs page or sidebar section.
- **Recommendation:** If Notes is a released feature, add docs. If not, ensure it's not accessible to users.

### M-4: Event types are not documented

- **App location:** Event create form > Event Type dropdown
- **Description:** The event create form has an "Event Type" dropdown with options: Regular Event, Party/Social Event, Meeting, Appointment. The docs never mention event types or explain that Party events "can invite external guests and have special styling."
- **Recommendation:** Add a section to the Create an Event docs explaining event types and their differences.

---

## Confusing (5)

### CF-1: Feature enablement path is unclear across all gated features

- **Pages:** `/trips/overview`, `/recipes/overview`, `/household-management`, `/groceries/overview`
- **Description:** Each gated feature has a "Not seeing [feature]?" callout that says: "a family admin can enable it in the web app: user menu (top right) > Family Management > Family Settings > Features > toggle [feature] on." This is accurate and helpful.
- **Issue:** However, a brand-new account with default settings only has Groceries enabled. Trips, Recipes, and Households are all disabled. A new user reading the docs from top to bottom will encounter many sections describing features they can't see, which is disorienting.
- **Recommendation:** Consider adding a note in Getting Started that links to the feature enablement path. The individual section callouts are good but the Getting Started flow should prepare users for this.

### CF-2: Calendar and Events docs overlap creates confusion

- **Pages:** `/calendar/*` (6 pages) and `/events/*` (8 pages)
- **Description:** The docs have separate "Calendar" and "Events" sections in the sidebar. But in the app, Calendar View is accessed from the Events page (Events > Calendar View button). There is no standalone "Calendar" section in the app's navigation.
- **The docs breadcrumbs** correctly show "Events > Calendar View" for Calendar pages, which is good, but the top-level sidebar separation suggests they're independent features.
- **Recommendation:** Consider grouping Calendar pages under Events in the sidebar, or add a note at the top of the Calendar overview explaining how to reach it.

### CF-3: Sync section doesn't map to any visible app label

- **Pages:** `/sync/*` (6 pages)
- **Description:** The docs have a "Sync" section with 6 pages about calendar syncing. In the app, this functionality lives under "External Accounts" (user dropdown) and "My Calendars" / "Add External Calendar" (Calendar View page). The word "Sync" doesn't appear as a label anywhere in the app navigation.
- **Recommendation:** Add a note explaining that "sync" in the docs corresponds to "External Accounts" and "Calendar Management" in the app.

### CF-4: Weekend Highlights page says "not available" but remains in sidebar

- **Page:** `/feed/weekend-highlights`
- **Description:** The page says "Weekend highlights are not available in the ClanCal web app right now." The feature has no web presence, but the page sits in the sidebar alongside functioning Feed pages.
- **Recommendation:** Remove from sidebar or label as "(mobile only)".

### CF-5: Groceries nav path description varies between pages

- **Page:** `/groceries/overview`, `/groceries/lists-and-items`
- **Docs say:** "Open the Family menu and choose Groceries"
- **App behavior:** When only Groceries is enabled (default), Groceries appears as a top-level nav item. When other features are enabled (Trips, Recipes, Households), Groceries moves into the Family dropdown. The docs path is only correct in the latter case.
- **Recommendation:** Note that the nav location depends on which features are enabled, or use a more generic instruction.

---

## Minor (5)

### m-1: Footer links "Terms of Service" and "Contact" point to `#`

- **App location:** Footer on every page
- **Description:** The app footer has "Terms of Service" and "Contact" links that both have `href="#"` — they're dead links.
- **Recommendation:** Add actual URLs or remove the links.

### m-2: Support contact wording is inconsistent across docs

- **Pages:** Multiple ("If it didn't work" sections)
- **Description:** Most pages say "email support@clancal.com" but phrasing varies ("reach out", "take a screenshot and email", "we'll help").
- **Recommendation:** Standardize the support CTA across all pages.

### m-3: FAQ page is minimal

- **Page:** `/faq`
- **Description:** The FAQ covers only ~5 questions. Key topics like "How do I delete an event?", "Can I share a grocery list?", or "How do I disconnect a calendar?" are not addressed.
- **Recommendation:** Expand with common user questions, or add cross-links to relevant docs pages.

### m-4: Privacy page references canonical policy without a direct link

- **Page:** `/privacy`
- **Docs say:** "For the full policy, please see the canonical version on clancal.com/privacy."
- **Issue:** There's no clickable hyperlink to the external privacy policy.
- **Recommendation:** Add a direct link.

### m-5: Docs top-nav "Get the app" button has no visible action

- **Page:** All docs pages (top navigation bar)
- **Description:** The "Get the app" button in the docs site top nav doesn't navigate anywhere on click (no visible download page or modal appeared during testing).
- **Recommendation:** Wire it to a download page or the App Store/Play Store links.

---

## Summary by Section

| Section | Pages | Findings | Overall Status |
|---------|-------|----------|----------------|
| Home | 1 | I-1 | Nav description needs update |
| Dashboard | 1 | I-2 | Missing Trips + Quick Actions |
| Getting Started | 4 | CF-1 | Mostly accurate; feature enablement note needed |
| Feed | 3 | CF-4 | Weekend highlights stub |
| Calendar | 6 | CF-2 | Accurate content, confusing sidebar placement |
| Events | 8 | C-1, I-3, M-4 | CSV import broken, event types undocumented |
| Sync | 6 | CF-3 | Accurate content, "Sync" label not in app |
| Family | 5 | — | Accurate and substantive |
| Groceries | 5 | CF-5 | Nav path varies by feature state |
| Trips | 8 | — | Accurate and substantive |
| Recipes | 2 | — | Accurate and substantive |
| Meals | 2 | I-7 | Sidebar placement contradicts content |
| Household Management | 8 | — | Accurate and substantive |
| Account & Settings | 6 | I-4, I-5, I-6 | Label mismatches |
| Troubleshooting | 6 | — | Accurate and substantive |
| Policies (FAQ + Privacy) | 2 | m-3, m-4 | Minimal content |
| Updates (blog) | 1 | C-2 | Empty page |
| **App-only (no docs)** | — | M-1, M-2, M-3 | Digital Frames, Invitations, Notes undocumented |

---

## Prioritized Recommendations

### Priority 1 — Fix critical broken features (C-1, C-2)
1. **CSV Import:** Investigate why `/events/csv/import/` redirects to `/events/`. If the feature is behind a flag or permission, show a message instead of silently redirecting.
2. **Updates page:** Either add blog content to populate the index or remove "Updates" from the docs navbar.

### Priority 2 — Fix inaccurate navigation descriptions (I-1, I-2)
Update the home page and Dashboard docs to accurately reflect the current nav structure: Trips/Recipes are top-level, Households/Groceries are under Family, and the user dropdown includes Digital Frames, Invitations, and Billing.

### Priority 3 — Fix label mismatches (I-3, I-4, I-5, I-6)
These are quick text fixes: "Schedule tab" → "Events tab", "Manage Calendars" → correct path, "Connected Accounts" → "Account Connections", notification settings label alignment.

### Priority 4 — Document missing features (M-1, M-2, M-3, M-4)
Add docs pages for Digital Frames, Invitations, and Notes (if user-facing). Document event types in the Create an Event page.

### Priority 5 — Reduce sidebar confusion (I-7, CF-2, CF-3)
Nest Meals under Trips. Consider grouping Calendar under Events. Add a note that "Sync" maps to "External Accounts" in the app.

### Priority 6 — Improve new-user experience (CF-1, CF-5)
Add feature enablement guidance to Getting Started. Note that nav layout changes based on enabled features.

### Priority 7 — Clean up minor issues (m-1 through m-5)
Fix dead footer links, standardize support CTAs, expand FAQ, add privacy policy link, wire "Get the app" button.
