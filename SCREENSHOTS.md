# ClanCal Docs: Combination Screenshot Matrix (Public)

This is the must-capture mobile screenshot list for the public docs site. The
default product experience is the Combination mobile app.

## Baseline

- Platform: iOS Detox first
- Device: iPhone simulator
- Theme: Light mode
- Locale: en-US
- Data: deterministic local dataset from `seed_product_photos --reset`
- Seed expectation: default user is `mom@productphotos.local`
- Seed expectation: visible Combination tabs are Today, Calendar, To-Dos, Groups,
  and Profile
- Seed expectation: Recipes are reachable from Groups, and Meals are reachable
  from the seeded `OBX 2026 Trip`
- Polish: no debug banners, permission modals, notification banners, Digital
  Frames, Charter, admin, or internal-only surfaces

## Capture checklist

This is a capture plan. Only publish images that match the current controls and show a successful load. Keep the current guide text-only when a clean capture is unavailable. The previous Calendar, To-Dos, Groups, Profile and grocery detail captures need replacement before reuse.

For each published image, check the screen and example data, describe the relevant controls in the alt text, and review the built guide on phone and desktop. Never include invitation codes, private calendar URLs, or real household data.

## Target screens

0. `product-photos/ios/00-login.png`: Login screen.
1. `product-photos/ios/01-today.png`: Today tab with seeded events/tasks/lists.
2. `product-photos/ios/02-calendar.png`: Calendar tab.
3. `product-photos/ios/03-todos.png`: To-Dos tab overview.
4. `product-photos/ios/04-groups.png`: Groups tab, including Trips and Recipes entry points.
5. `product-photos/ios/05-profile.png`: Profile tab.
6. `product-photos/ios/06-event-detail.png`: Seeded event detail.
7. `product-photos/ios/07-create-event.png`: Create Event form.
8. `product-photos/ios/08-groceries-lists.png`: To-Dos lists view with grocery lists.
9. `product-photos/ios/09-grocery-list-detail.png`: Grocery list detail.
10. `product-photos/ios/10-recipes.png`: Recipes list from Groups.
11. `product-photos/ios/11-trips.png`: Trips list from Groups.
12. `product-photos/ios/12-trip-detail.png`: Seeded trip detail.
13. `product-photos/ios/13-trip-members.png`: Trip members.
14. `product-photos/ios/14-trip-packing.png`: Trip packing list.
15. `product-photos/ios/15-trip-groceries.png`: Trip grocery list.
16. `product-photos/ios/16-trip-meals.png`: Trip Meals screen.
17. `product-photos/ios/17-meal-plan-detail.png`: Meal plan detail.
18. `product-photos/ios/18-manage-members.png`: Group member management.
19. `product-photos/ios/19-add-child-tap-plus.png`: Children section before adding a child.
20. `product-photos/ios/20-add-child-form.png`: Add Child form.

## Capture + Import

1. Start/reset the local backend and seed data:
   `web-backend` -> `python manage.py seed_product_photos --reset`
2. Set E2E_EMAIL and E2E_PASSWORD for the local seed account and capture via Detox:
   `mobile` -> `npm run screenshots:ios`
3. Copy final PNGs into `marketing-assets/product-photos/ios/`.
4. Add any new files to `docs-site/scripts/asset-allowlist.json`.
5. Sync into Docusaurus:
   `docs-site` -> `npm run sync:assets`
