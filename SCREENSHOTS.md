# ClanCal Docs: Mobile Screenshot Matrix (Public)

This is the **must-capture** mobile screenshot list for the public ClanCal docs site.

## Baseline (keep consistent)

- Platform: iOS (Detox) first
- Device: iPhone simulator (latest available)
- Theme: Light mode
- Locale: en-US
- Data: seeded deterministic local dataset (`seed_product_photos --reset`)
- Seed expectation: one trip is `OBX Beach Week` with same-day events for capture:
  `Beach House Check-In`, `Lunch @ Sam & Omie's`, `Jockey's Ridge Sunset Hike`,
  `Bonfire on the Beach`
- Seed expectation: the trip detail view is seeded with `gamification_enabled = false`
  to avoid extra badges/noise in public docs screenshots
- Polish: no debug banners, no permission modals, no notification banners

## Public-scope guardrails (do not capture)

- **Digital Frames** (any screen, setup, device list, provisioning code, etc.)
- **Charter** content (captain/booking flows, UI, screenshots)
- Internal/experimental screens, feature-flag UIs, admin tools, or infrastructure runbooks

## Tier 1: Required for launch (mobile-first onboarding + core flows)

These are the screenshots we should have before shipping the docs:

0. `product-photos/ios/00-login.png`: Login screen (no personal data entered).
1. `product-photos/ios/01-schedule.png`: Schedule list with seeded “Showcase Tuesday” events visible.
2. `product-photos/ios/02-feed.png`: Feed with a couple of seeded moments.
3. `product-photos/ios/03-family.png`: Family dashboard **without** any Frames section visible.
4. `product-photos/ios/04-profile.png`: Profile screen (entry point to settings).
5. `product-photos/ios/05-event-detail.png`: Event detail for a seeded event (shows time + person).
6. `product-photos/ios/06-create-event.png`: Create Event form (title/fields visible).
7. `product-photos/ios/07-invite-members.png`: Invite Members screen (share/invite code UI).
8. `product-photos/ios/08-calendar-connections.png`: External Calendars screen (connect button visible).
9. `product-photos/ios/09-groceries-lists.png`: Groceries lists (at least one list).
10. `product-photos/ios/10-shop-mode.png`: Shop Mode / consolidated list with items.

## Tier 2: Next up (nice to have)

- `product-photos/ios/11-household.png`: Property/household (list or detail; no onboarding overlay).
- `product-photos/ios/12-trips.png`: `OBX Beach Week` trip detail (packing/members/docs
  actions visible).
- `product-photos/ios/13-meals.png`: Meal plan detail (schedule grid visible).
- `product-photos/ios/14-recipes.png`: Recipe list or recipe detail (clean, appetizing).
- `screenshots/screenshot-trip-meals-tab.png`: Meal plan list for a trip (from trip detail Meals action).

## Capture + import (how this gets into the docs site)

1. Capture via Detox (recommended): `mobile` → `npm run screenshots:ios`
2. Copy final PNGs into: `marketing-assets/product-photos/ios/`
3. (Optional) Generate public-friendly callouts/redactions:
   - `docs-site` → `.venv/bin/python scripts/annotate-screenshots.py`
   - Outputs to: `marketing-assets/product-photos/ios/annotated/`
4. Add the new files to the docs allowlist: `docs-site/scripts/asset-allowlist.json`
5. Sync into the Docusaurus build: `docs-site` → `npm run sync:assets`
