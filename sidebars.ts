import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  clancalSidebar: [
    "index",
    {
      type: "category",
      label: "Getting Started",
      items: [
        "getting-started/download-and-sign-in",
        "getting-started/choose-your-onboarding-path",
        "getting-started/create-or-join-a-family",
        "getting-started/invite-your-people",
        "getting-started/connect-a-calendar",
      ],
    },
    {
      type: "category",
      label: "Today",
      items: [
        "dashboard",
        "organize/overview",
        "feed/overview",
        "feed/post-a-moment",
        "feed/weekend-highlights",
      ],
    },
    {
      type: "category",
      label: "Clancy",
      items: [
        "clancy/overview",
        "clancy/mobile",
        "clancy/web",
        "clancy/trips-and-events",
        "clancy/review-and-approve",
      ],
    },
    {
      type: "category",
      label: "Calendar & Events",
      items: [
        "calendar/overview",
        "events/overview",
        "calendar/create-an-event",
        "events/event-details",
        "events/create-from-a-picture",
        "events/import-from-csv",
        "events/bulk-edit",
        "events/map-view",
        "events/invitations-and-sharing",
        "events/tentative-dates-and-availability",
        "events/participants",
        "events/moments-around-events",
        {
          type: "category",
          label: "Calendar Tools",
          items: [
            "calendar/views",
            "calendar/recurring-events",
            "calendar/private-events-and-visibility",
            "calendar/reminders-and-notifications",
            "account/calendar-management",
          ],
        },
        {
          type: "category",
          label: "Calendar Connections",
          items: [
            "sync/overview",
            "sync/google-calendar",
            "sync/apple-calendar",
            "sync/calendar-url-subscriptions",
            "sync/sports-app-calendars",
            "sync/conflicts-duplicates-and-timezones",
            "sync/troubleshooting",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "To-Dos and Lists",
      items: [
        "organize/family-tasks",
        "organize/extract-tasks-from-photo",
        "organize/chore-programs",
        "groceries/overview",
        "groceries/lists-and-items",
        "groceries/shop-mode",
        "groceries/coupons",
        "groceries/product-preferences",
      ],
    },
    {
      type: "category",
      label: "Groups",
      items: [
        "family/overview",
        "family/roles-and-permissions",
        "family/member-colors",
        "family/family-networks",
        "family/kids-and-pets",
      ],
    },
    {
      type: "category",
      label: "Trips",
      items: [
        "trips/overview",
        "trips/create-and-invite",
        "trips/members",
        "trips/properties",
        "trips/packing-lists",
        "trips/grocery-lists",
        "trips/trip-calendar",
        "trips/regional-events-and-specials",
        "trips/documents",
        {
          type: "category",
          label: "Meals",
          items: ["meals/overview", "meals/meal-plans"],
        },
      ],
    },
    {
      type: "category",
      label: "Recipes",
      items: ["recipes/overview", "recipes/add-edit-and-organize"],
    },
    {
      type: "category",
      label: "Profile & Settings",
      items: [
        "account/profile",
        "account/home-screen-widgets",
        "account/notifications",
        "account/invitations",
        "account/devices-and-security",
        "account/billing-and-subscriptions",
        "account/delete-account",
      ],
    },
    {
      type: "category",
      label: "Troubleshooting",
      items: [
        "troubleshooting/overview",
        "troubleshooting/login-and-email-verification",
        "troubleshooting/invites-and-codes",
        "troubleshooting/push-notifications",
        "troubleshooting/calendar-sync",
        "troubleshooting/report-a-problem",
      ],
    },
    {
      type: "category",
      label: "Policies",
      items: ["faq", "privacy"],
    },
  ],
};

export default sidebars;
