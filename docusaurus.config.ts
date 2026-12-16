import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'GameSentenceMiner',
  tagline: 'Turn your gaming time into language fluency.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.gamesentenceminer.com',
  baseUrl: '/',

  organizationName: 'Beangate',
  projectName: 'GameSentenceMiner',

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      ja: {
        label: '日本語',
        htmlLang: 'ja-JP',
      },
    },
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+JP:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
      },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/bpwhelan/gsm-docs/edit/main/',
          showLastUpdateTime: false,
          lastVersion: 'current',
          versions: {
            current: {
              label: 'Current (Desktop App)',
              path: '',
              banner: 'none',
              badge: false,
            },
            legacy: {
              label: 'Legacy (Python / Electron)',
              path: 'legacy',
              banner: 'unmaintained',
              badge: true,
            },
          },
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/bpwhelan/gsm-docs/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/docs/guides/ai-features',
            to: '/docs/features/ai-features',
          },
          {
            from: '/docs/how-to-use-gsm',
            to: '/docs/getting-started',
          },
          {
            from: '/legacy',
            to: '/docs/legacy/overview',
          },
        ],
      },
    ],
  ],

  themeConfig: {
    image: 'img/icon.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
    navbar: {
      title: 'GameSentenceMiner',
      hideOnScroll: false,
      logo: {
        alt: 'GameSentenceMiner Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Guide',
        },
        {
          to: '/docs/getting-started',
          label: 'Quick Start',
          position: 'left',
        },
        {
          to: '/docs/troubleshooting',
          label: 'Troubleshooting',
          position: 'left',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
          dropdownActiveClassDisabled: true,
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://discord.gg/yP8Qse6bb8',
          className: 'header-discord-link',
          'aria-label': 'Discord server',
          position: 'right',
        },
        {
          href: 'https://github.com/bpwhelan/GameSentenceMiner',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get Started',
          items: [
            {
              label: 'Welcome to GSM',
              to: '/docs/overview',
            },
            {
              label: 'Quick Start & First Card',
              to: '/docs/getting-started',
            },
            {
              label: 'Anki & Dictionaries',
              to: '/docs/getting-started/yomitan-anki',
            },
            {
              label: 'Troubleshooting & FAQ',
              to: '/docs/troubleshooting',
            },
          ],
        },
        {
          title: 'Core Features',
          items: [
            {
              label: 'OCR & Screen Reading',
              to: '/docs/features/ocr',
            },
            {
              label: 'Text Hooking',
              to: '/docs/features/text-hook',
            },
            {
              label: 'In-Game Overlay',
              to: '/docs/features/overlay',
            },
            {
              label: 'Anki Enhancement',
              to: '/docs/features/anki-enhancement',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Discord Server',
              href: 'https://discord.gg/yP8Qse6bb8',
            },
            {
              label: 'YouTube Channel',
              href: 'https://www.youtube.com/@GameSentenceMiner',
            },
            {
              label: 'Blog & Updates',
              to: '/blog',
            },
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'Download GSM',
              href: 'https://github.com/bpwhelan/GameSentenceMiner/releases/latest',
            },
            {
              label: 'GitHub Repository',
              href: 'https://github.com/bpwhelan/GameSentenceMiner',
            },
            {
              label: 'Legacy Docs (Python/Electron)',
              to: '/docs/legacy/overview',
            },
            {
              label: 'Support on Ko-Fi',
              href: 'https://ko-fi.com/beangate',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Beangate · GameSentenceMiner Documentation`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['bash', 'json', 'powershell', 'toml', 'yaml', 'ini', 'markup-templating', 'handlebars'],
    },
    mermaid: {
      theme: { light: 'neutral', dark: 'dark' },
      options: {
        flowchart: {
          htmlLabels: true,
          useMaxWidth: true,
          padding: 16,
          nodeSpacing: 45,
          rankSpacing: 52,
          curve: 'basis',
        },
        themeVariables: {
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: '14px',
        },
      },
    },
  } satisfies Preset.ThemeConfig,

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'ja'],
        ignoreFiles: [/Translated/],
        forceIgnoreNoIndex: true,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],
};

export default config;
