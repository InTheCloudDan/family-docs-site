import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  clancalSidebar: [
    'index',
    'dashboard',
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/download-and-sign-in',
        'getting-started/choose-your-onboarding-path',
        'getting-started/create-or-join-a-family',
        'getting-started/invite-your-people',
        'getting-started/connect-a-calendar',
      ],
    },
    {
      type: 'category',
      label: 'Feed',
      items: [
        'feed/overview',
        'feed/post-a-moment',
      ],
    },
    {
      type: 'category',
      label: 'Events',
      items: [
        'events/overview',
        'events/event-details',
        'events/invitations-and-sharing',
        'events/tentative-dates-and-availability',
        'events/participants',
        'events/create-from-a-picture',
        'events/import-from-csv',
        'events/bulk-edit',
        'events/map-view',
        'events/moments-around-events',
        {
          type: 'category',
          label: 'Calendar View',
          items: [
            'calendar/overview',
            'calendar/create-an-event',
            'calendar/views',
            'calendar/recurring-events',
            'calendar/private-events-and-visibility',
            'calendar/reminders-and-notifications',
          ],
        },
        {
          type: 'category',
          label: 'Sync',
          items: [
            'sync/overview',
            'sync/google-calendar',
            'sync/apple-calendar',
            'sync/calendar-url-subscriptions',
            'sync/sports-app-calendars',
            'sync/conflicts-duplicates-and-timezones',
            'sync/troubleshooting',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Family',
      items: [
        'family/overview',
        'family/roles-and-permissions',
        'family/member-colors',
        'family/family-networks',
        'family/kids-and-pets',
      ],
    },
    {
      type: 'category',
      label: 'Groceries',
      items: [
        'groceries/overview',
        'groceries/lists-and-items',
        'groceries/shop-mode',
        'groceries/coupons',
        'groceries/product-preferences',
      ],
    },
    {
      type: 'category',
      label: 'Trips',
      items: [
        'trips/overview',
        'trips/create-and-invite',
        'trips/members',
        'trips/properties',
        'trips/packing-lists',
        'trips/grocery-lists',
        'trips/trip-calendar',
        'trips/documents',
        {
          type: 'category',
          label: 'Meals (inside Trips)',
          items: ['meals/overview', 'meals/meal-plans'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Recipes',
      items: [
        'recipes/overview',
        'recipes/add-edit-and-organize',
      ],
    },
    {
      type: 'category',
      label: 'Notes',
      items: [
        'notes/overview',
      ],
    },
    {
      type: 'category',
      label: 'Household Management',
      items: [
        'household-management/index',
        'household-management/households',
        'household-management/appliances',
        'household-management/maintenance',
        'household-management/consumables',
        'household-management/vehicles',
        'household-management/projects',
        'household-management/notifications-and-reminders',
      ],
    },
    {
      type: 'category',
      label: 'Account & Settings',
      items: [
        'account/profile',
        'account/calendar-management',
        'account/notifications',
        'account/invitations',
        'account/devices-and-security',
        'account/billing-and-subscriptions',
        'account/delete-account',
      ],
    },
    {
      type: 'category',
      label: 'Troubleshooting',
      items: [
        'troubleshooting/overview',
        'troubleshooting/login-and-email-verification',
        'troubleshooting/invites-and-codes',
        'troubleshooting/push-notifications',
        'troubleshooting/calendar-sync',
        'troubleshooting/report-a-problem',
      ],
    },
    {
      type: 'category',
      label: 'Policies',
      items: ['faq', 'privacy'],
    },
  ],
};

export default sidebars;
