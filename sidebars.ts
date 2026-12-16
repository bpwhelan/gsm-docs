import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Start Here',
      collapsed: false,
      items: [
        'welcome',
        'start-here/quick-start',
        {
          type: 'category',
          label: 'Install by Platform',
          collapsed: false,
          items: [
            'start-here/install/windows',
            'start-here/install/linux',
            'start-here/install/macos',
            'start-here/install/steam-deck',
          ],
        },
        'start-here/anki-and-dictionaries',
      ],
    },
    {
      type: 'category',
      label: 'Getting Text From Games',
      collapsed: false,
      items: [
        'getting-text/choosing-a-method',
        'getting-text/game-capture',
        'getting-text/ocr',
        'getting-text/text-hooking',
        'getting-text/speech-recognition',
        'getting-text/text-processing',
      ],
    },
    {
      type: 'category',
      label: 'Reading, Lookups & Mining',
      collapsed: false,
      items: [
        'reading-and-mining/reading-and-text-feed',
        'reading-and-mining/overlay',
        'reading-and-mining/overlay-gamepad',
        'reading-and-mining/anki-enhancement',
        'reading-and-mining/ai-features',
        'reading-and-mining/custom-dictionaries',
      ],
    },
    {
      type: 'category',
      label: 'Automation & Extras',
      collapsed: true,
      items: [
        'automation/game-automation',
        'automation/game-pausing',
        'automation/longplay',
      ],
    },
    {
      type: 'category',
      label: 'Stats, Library & Sync',
      collapsed: true,
      items: [
        'stats-and-sync/stats-and-library',
        'stats-and-sync/sync-and-imports',
      ],
    },
    {
      type: 'category',
      label: 'How-To Guides',
      collapsed: true,
      items: [
        'guides/mining-hard-subbed-content',
        'guides/incomplete-sentences',
        'guides/migrating-from-legacy',
      ],
    },
    {
      type: 'category',
      label: 'Help & Reference',
      collapsed: false,
      items: [
        'help/troubleshooting',
        'help/settings-reference',
      ],
    },
  ],
};

export default sidebars;
