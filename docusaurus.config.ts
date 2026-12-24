import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import FACTS from './seo/project.seo.json';
import { APPS_LASTMOD, OTHER_PLATFORMS } from './src/data/platforms';
import { ECOSYSTEM_CHECKED } from './src/data/ecosystem';
import { HOME_UPDATED } from './src/data/home';
import noGlobalHighlighter from './plugins/no-global-highlighter';
import reactApart from './plugins/react-apart';
import {lightCode} from './plugins/light-code';

// ---------------------------------------------------------------------------
// FilesHub — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// Product: https://fileshub.zaions.com  (API base: https://fileshub.zaions.com/api/v1)
// ---------------------------------------------------------------------------

const SITE_URL = 'https://fileshub-docs.zaions.com';

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  title: 'FilesHub Docs',
  tagline: 'File storage + utility API for every app, priced per service. Upload, store, and serve files over a simple HTTP API keyed by X-API-Key.',
  favicon: 'img/favicon.svg',

  // Production URL — served from GitHub Pages (custom domain via static/CNAME).
  url: SITE_URL,
  baseUrl: '/',

  // GitHub metadata (drives OG tags + edit-this-page links + Pages deploy)
  organizationName: 'aoneahsan',
  projectName: 'files-hub-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  // SEO + AI-citability head tags. The JSON-LD payloads (WebSite,
  // Organization, SoftwareApplication) help Google Rich Results,
  // Perplexity, ChatGPT, Gemini, and Claude extract structured entity
  // data when citing this documentation.
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'application/xml',
        title: 'FilesHub Docs sitemap',
        href: `${SITE_URL}/sitemap.xml`,
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: 'FilesHub Docs feed',
        href: `${SITE_URL}/feed.xml`,
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'FilesHub Docs' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'apple-mobile-web-app-title', content: 'FilesHub Docs' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#6366f1' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: 'FilesHub Docs',
            url: `${SITE_URL}/`,
            description: FACTS.definition,
            inLanguage: 'en',
            publisher: { '@id': 'https://zaions.com/#org' },
          },
          {
            '@type': 'Person',
            '@id': 'https://aoneahsan.com/#person',
            name: FACTS.author.name,
            url: FACTS.author.url,
            sameAs: FACTS.author.sameAs,
            worksFor: { '@id': 'https://zaions.com/#org' },
          },
          {
            '@type': 'Organization',
            '@id': 'https://zaions.com/#org',
            name: FACTS.publisher.name,
            url: FACTS.publisher.url,
            logo: FACTS.publisher.logo,
            founder: { '@id': 'https://aoneahsan.com/#person' },
          },
        ],
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // GitHub Pages serves `<route>/index.html`: the slashed address answers 200 and the bare one is sent to it.
  trailingSlash: true,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  // Local plugin: mirror every docs page as raw Markdown under /raw/** +
  // /raw/manifest.json, for AI coding agents (see plugins/raw-docs.js).
  // feed.js writes /feed.xml and /feed, and checks llms.txt.
  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts'],
  plugins: [
    reactApart,
    noGlobalHighlighter,
    './plugins/raw-docs.js',
    './plugins/feed.js',
    // The tag pages repeated the sidebar. Their addresses were in the sitemap, so each leads to the section it listed.
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: '/tags', to: '/intro' },
          { from: '/tags/email-marketing', to: '/email-marketing/overview' },
          { from: '/tags/guides', to: '/guides/integrate-from-any-app' },
          { from: '/tags/other-apps', to: '/other-apps' },
        ],
      },
    ],
  ],

  customFields: { pageCount: { id: gaMeasurementId } },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal files docs/MANUAL-TASKS.md and docs/PACKAGES.md. Keep the paths (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PACKAGES.md',
            'search-consoles/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/files-hub-docs/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: null,
          priority: null,
          lastmod: 'date',
          // Pages made of components have no front matter date: each takes the date of the data it shows.
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
            const items = await defaultCreateSitemapItems(params);
            const newest = items.map((item) => item.lastmod ?? '').sort().at(-1);
            const dates: Record<string, string | undefined> = {
              '/': HOME_UPDATED,
              '/apps/': APPS_LASTMOD,
              '/ecosystem/': ECOSYSTEM_CHECKED,
              '/feed/': newest,
            };
            return items.map((item) => ({ ...item, lastmod: dates[new URL(item.url).pathname] ?? item.lastmod }));
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      { name: 'yandex-verification', content: 'ffc2cf741c9b8c71' },
      { name: 'description', content: FACTS.description },
      { name: 'keywords', content: 'fileshub, file storage api, file upload api, http file storage, public file url, image hosting api, x-api-key, multipart upload, laravel file storage, store files api, free file storage backend, capacitor file upload, react file upload api' },
      { name: 'author', content: 'Ahsan Mahmood' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'FilesHub Docs' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'Ahsan Mahmood' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'FilesHub',
      logo: {
        alt: 'FilesHub logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/getting-started/quick-start',
          label: 'Quick Start',
          position: 'left',
        },
        {
          to: '/api/overview',
          label: 'API Reference',
          position: 'left',
        },
        {
          type: 'dropdown',
          label: 'Get FilesHub',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          to: '/about-the-author',
          label: 'Author',
          position: 'right',
        },
        {
          href: 'https://github.com/aoneahsan/files-hub-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get FilesHub',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro' },
            { label: 'Quick Start', to: '/getting-started/quick-start' },
            { label: 'Authentication', to: '/getting-started/authentication' },
            { label: 'API Reference', to: '/api/overview' },
            { label: 'Other apps (for people)', to: '/other-apps' },
            { label: 'Questions', to: '/faq' },
            { label: 'Docs feed', to: '/feed' },
          ],
        },
        {
          title: 'Product',
          items: [
            { label: 'FilesHub', href: 'https://fileshub.zaions.com' },
            { label: 'Pricing', href: 'https://fileshub.zaions.com/pricing' },
            { label: 'Integration overview', href: 'https://fileshub.zaions.com/ai-integration' },
            { label: 'Docs source', href: 'https://github.com/aoneahsan/files-hub-docs' },
          ],
        },
        {
          title: 'Built by Ahsan Mahmood',
          items: [
            { label: 'About the developer', to: '/about-the-author' },
            { label: 'More from Zaions', to: '/ecosystem' },
            { label: 'aoneahsan.com', href: 'https://aoneahsan.com' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/aoneahsan' },
            { label: 'GitHub', href: 'https://github.com/aoneahsan' },
            { label: 'npm packages', href: 'https://www.npmjs.com/~aoneahsan' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ahsan Mahmood. FilesHub is developed with love by the Zaions team. These docs are MIT-licensed. Google Analytics counts <a href="/privacy/">which pages are read</a>.`,
    },
    prism: {
      theme: lightCode,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'php', 'dart', 'yaml', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
