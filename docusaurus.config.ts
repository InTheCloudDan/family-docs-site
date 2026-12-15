import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import dotenv from "dotenv";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

dotenv.config();

function envOrDefault(name: string, fallback: string) {
  const value = process.env[name];
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

const ALGOLIA_APP_ID = envOrDefault("ALGOLIA_APP_ID", "YOUR_APP_ID");
const ALGOLIA_INDEX_NAME = envOrDefault("ALGOLIA_INDEX_NAME", "clancal_docs");
const ALGOLIA_SEARCH_API_KEY = envOrDefault("ALGOLIA_SEARCH_API_KEY", "YOUR_SEARCH_ONLY_API_KEY");

const DOCS_GTM_ID = envOrDefault("DOCS_GTM_ID", "GTM-58GKVDCJ");

const config: Config = {
  title: "Fastest Way to Organize Your Family",
  tagline: "A little more calm for family life.",
  favicon: "img/favicon.png",

  url: "https://docs.clancal.com",
  baseUrl: "/",
  trailingSlash: false,

  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  stylesheets: [
    {
      href: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap",
      type: "text/css",
    },
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.ts"),
        },
        blog: false,
        sitemap: {
          changefreq: "weekly",
          priority: 0.5,
          filename: "sitemap.xml",
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/brand/og.png",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "ClanCal",
      logo: {
        alt: "ClanCal",
        src: "img/brand/clancal-icon.png",
        width: 32,
        height: 32,
      },
      items: [
        {
          type: "doc",
          docId: "getting-started/download-and-sign-in",
          position: "left",
          label: "Getting\u00A0Started",
        },
        {
          type: "doc",
          docId: "organize/overview",
          position: "left",
          label: "Today",
        },
        {
          type: "doc",
          docId: "calendar/overview",
          position: "left",
          label: "Calendar",
        },
        {
          type: "doc",
          docId: "groceries/overview",
          position: "left",
          label: "To-Dos",
        },
        {
          type: "doc",
          docId: "family/overview",
          position: "left",
          label: "Groups",
        },
        {
          type: "dropdown",
          label: "More",
          position: "left",
          items: [
            { type: "doc", docId: "trips/overview", label: "Trips" },
            { type: "doc", docId: "recipes/overview", label: "Recipes" },
            { type: "doc", docId: "account/profile", label: "Profile & Settings" },
            { type: "doc", docId: "troubleshooting/overview", label: "Troubleshooting" },
            { type: "doc", docId: "faq", label: "FAQ" },
            { type: "doc", docId: "privacy", label: "Privacy" },
          ],
        },
        { type: "search", position: "right" },
        {
          type: "dropdown",
          label: "Get the app",
          position: "right",
          items: [
            { href: "https://clancal.com/download", label: "Download" },
            { href: "https://app.clancal.com", label: "Open app" },
          ],
        },
      ],
    },
    footer: {
      style: "light",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Getting Started",
              to: "/getting-started/download-and-sign-in",
            },
            { label: "Today", to: "/organize/overview" },
            { label: "Calendar", to: "/calendar/overview" },
            { label: "Groups", to: "/family/overview" },
            { label: "Troubleshooting", to: "/troubleshooting/overview" },
          ],
        },
        {
          title: "Policies",
          items: [
            {
              label: "FAQ",
              to: "/faq",
            },
            {
              label: "Privacy",
              to: "/privacy",
            },
          ],
        },
        {
          title: "ClanCal",
          items: [
            {
              label: "Open app",
              href: "https://app.clancal.com",
            },
            {
              label: "Download",
              href: "https://clancal.com/download",
            },
            { label: "clancal.com", href: "https://clancal.com" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} ClanCal. Made with heart for families everywhere.`,
    },
    algolia: {
      appId: ALGOLIA_APP_ID,
      apiKey: ALGOLIA_SEARCH_API_KEY,
      indexName: ALGOLIA_INDEX_NAME,
      contextualSearch: true,
      searchPagePath: "search",
    },
    googleTagManager: {
      containerId: DOCS_GTM_ID,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
