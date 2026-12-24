import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Sidebar layout for the FilesHub docs.
 * Every entry maps to a real .md file under ./docs.
 */
const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/quick-start',
        'getting-started/authentication',
        'getting-started/api-key-restrictions',
        'getting-started/file-visibility',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      collapsed: false,
      items: [
        'api/overview',
        {
          type: 'category',
          label: 'Objects',
          collapsed: true,
          items: [
            'api/upload-object',
            'api/get-object',
            'api/list-objects',
            'api/update-object',
            'api/delete-object',
          ],
        },
        {
          type: 'category',
          label: 'Emails',
          collapsed: true,
          items: [
            'api/emails-send',
            'api/email-templates',
            'api/email-schedules',
          ],
        },
        {
          type: 'category',
          label: 'Jobs & Ops',
          collapsed: true,
          items: [
            'api/jobs',
            'api/version-health',
          ],
        },
        {
          type: 'category',
          label: 'Bot protection',
          collapsed: true,
          items: ['api/turnstile'],
        },
        {
          type: 'category',
          label: 'Password manager',
          collapsed: true,
          items: [
            'api/passwords/overview',
            'api/passwords/quick-start',
            'api/passwords/access-and-scopes',
            'api/passwords/endpoints',
            'api/passwords/dashboard',
          ],
        },
        'api/billing',
        'api/pagination',
        'api/errors-and-limits',
        'api/security',
        'api/utilities-index',
        'api/openapi',
      ],
    },
    {
      type: 'category',
      label: 'Email marketing',
      collapsed: true,
      items: [
        'email-marketing/overview',
        'email-marketing/api',
        'email-marketing/product-integration',
        'email-marketing/people-pool',
        'email-marketing/cross-campaign-gap',
        'email-marketing/send-log',
        'email-marketing/batches',
        'email-marketing/deliverability',
        'email-marketing/contact-cleaning',
      ],
    },
    {
      type: 'category',
      label: 'Management API',
      collapsed: false,
      items: [
        'management-api/overview',
        'management-api/authentication',
        'management-api/endpoints',
        'management-api/supabase-projects',
        'management-api/supabase-accounts',
        'management-api/project-vault',
        'management-api/developer-accounts',
        'management-api/sign-in-provider-apps',
        'management-api/payment-accounts',
        'management-api/social-accounts',
        'management-api/amplitude-accounts',
        'management-api/stored-secrets',
        'management-api/keystores',
        'management-api/debug-keystores',
        'management-api/credential-checks',
        'management-api/google-oauth-keepalive',
        'management-api/agent-workflow',
      ],
    },
    {
      type: 'category',
      label: 'Other apps (for people)',
      collapsed: true,
      link: { type: 'doc', id: 'other-apps/index' },
      items: [
        'other-apps/access-keys',
        'other-apps/api',
        'other-apps/assistants',
        'other-apps/webhooks',
        'other-apps/two-step-sign-in',
      ],
    },
    {
      type: 'category',
      label: 'Integration Guides',
      collapsed: true,
      items: [
        'guides/integrate-from-any-app',
        'guides/browser-and-mobile-uploads',
      ],
    },
    'platform-services',
    'faq',
    'privacy',
    'changelog',
    {
      type: 'category',
      label: 'About',
      collapsed: true,
      items: ['about-the-author'],
    },
  ],
};

export default sidebars;
