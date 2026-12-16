import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Download,
  Gamepad2,
  History,
  Layers,
  Monitor,
  ScanText,
  Sparkles,
  Zap,
} from 'lucide-react';

import styles from './index.module.css';

function HeroSection() {
  const { i18n } = useDocusaurusContext();
  const homeScreenshot =
    i18n.currentLocale === 'ja'
      ? '/img/desktop/home-ja.png'
      : '/img/desktop/home-en.png';

  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={styles.heroGrid} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} />
            <Translate id="homepage.hero.badge">
              All-in-One Native Desktop App · No Python Required
            </Translate>
          </div>

          <Heading as="h1" className={styles.heroTitle}>
            <Translate id="homepage.hero.titlePart1">
              Turn your gaming time into
            </Translate>{' '}
            <span className={styles.heroGradient}>
              <Translate id="homepage.hero.titleHighlight">
                language fluency
              </Translate>
            </span>
          </Heading>

          <p className={styles.heroSubtitle}>
            <Translate id="homepage.hero.subtitle">
              GameSentenceMiner captures dialogue straight from your games via text hooks, built-in OCR, or speech recognition — lets you look up words in-game, and automatically adds voice audio, screenshots, and translations to your Anki cards.
            </Translate>
          </p>

          <div className={styles.heroActions}>
            <Link className={styles.primaryBtn} to="/docs/getting-started">
              <Translate id="homepage.hero.ctaStart">Quick Start Guide</Translate>
              <ArrowRight size={17} />
            </Link>
            <Link className={styles.secondaryBtn} to="/docs/overview">
              <BookOpen size={17} />
              <Translate id="homepage.hero.ctaDocs">Explore the Docs</Translate>
            </Link>
            <a
              className={styles.ghostBtn}
              href="https://github.com/bpwhelan/GameSentenceMiner/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} />
              <Translate id="homepage.hero.ctaDownload">Download GSM</Translate>
            </a>
          </div>

          <div className={styles.platformRow}>
            <span className={styles.platformLabel}>
              <Translate id="homepage.hero.installFor">Install for:</Translate>
            </span>
            <Link to="/docs/getting-started/windows" className={styles.platformPill}>
              Windows
            </Link>
            <Link to="/docs/getting-started/linux" className={styles.platformPill}>
              Linux
            </Link>
            <Link to="/docs/getting-started/macos" className={styles.platformPill}>
              macOS
            </Link>
            <Link to="/docs/getting-started/deck" className={styles.platformPill}>
              Steam Deck
            </Link>
          </div>
        </div>

        <div className={styles.showcaseWrap}>
          <div className={styles.showcaseWindow}>
            <div className={styles.windowChrome}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
              <span className={styles.windowTitle}>GameSentenceMiner — Home &amp; Live Reading Feed</span>
            </div>
            <img
              src={homeScreenshot}
              alt="GameSentenceMiner desktop app showing the live reading feed, game switcher, and status bar"
              className={styles.showcaseImg}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function WorkflowSection() {
  const steps = [
    {
      num: '01',
      title: translate({ id: 'homepage.workflow.step1.title', message: 'Play any game' }),
      desc: translate({
        id: 'homepage.workflow.step1.desc',
        message: 'Visual novels, RPGs, console games via capture card, or Steam Deck — pick your window once and play normally.',
      }),
    },
    {
      num: '02',
      title: translate({ id: 'homepage.workflow.step2.title', message: 'Capture dialogue automatically' }),
      desc: translate({
        id: 'homepage.workflow.step2.desc',
        message: 'Use built-in LunaHook, Textractor, or Agent when hookable — or offline ScreenAI, OneOCR, MeikiOCR, VOCR, and Google Lens when not.',
      }),
    },
    {
      num: '03',
      title: translate({ id: 'homepage.workflow.step3.title', message: 'Look up words without alt-tabbing' }),
      desc: translate({
        id: 'homepage.workflow.step3.desc',
        message: 'Hover with your mouse or navigate with a gamepad using built-in Yomitan, OwOtan, Hachidori, and Jiten Reader right over the game.',
      }),
    },
    {
      num: '04',
      title: translate({ id: 'homepage.workflow.step4.title', message: 'Mine rich Anki cards & track stats' }),
      desc: translate({
        id: 'homepage.workflow.step4.desc',
        message: 'One click creates a card — GSM automatically trims the exact voice line, grabs a screenshot or animated AVIF, and logs your reading progress.',
      }),
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            <Translate id="homepage.workflow.eyebrow">How it fits together</Translate>
          </span>
          <Heading as="h2" className={styles.sectionTitle}>
            <Translate id="homepage.workflow.title">
              Zero friction between playing and learning
            </Translate>
          </Heading>
          <p className={styles.sectionLead}>
            <Translate id="homepage.workflow.lead">
              GSM sits quietly between your game and Anki so you stay immersed in the story instead of fighting screenshots and audio editors.
            </Translate>
          </p>
        </div>

        <div className={styles.workflowGrid}>
          {steps.map((step) => (
            <div key={step.num} className={styles.workflowCard}>
              <div className={styles.stepNum}>{step.num}</div>
              <Heading as="h3" className={styles.cardHeading}>
                {step.title}
              </Heading>
              <p className={styles.cardBody}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: translate({ id: 'homepage.features.anki.title', message: 'Automatic Anki Enhancement' }),
      desc: translate({
        id: 'homepage.features.anki.desc',
        message: 'FireRedVAD & Silero voice trimming, static or animated AVIF screenshots, immediate or after-session review, Repeat Encounters, and one-click Lapis/Kiku/Senren setup.',
      }),
      to: '/docs/features/anki-enhancement',
    },
    {
      icon: ScanText,
      title: translate({ id: 'homepage.features.ocr.title', message: 'Built-In OCR & Text Hooking' }),
      desc: translate({
        id: 'homepage.features.ocr.desc',
        message: 'Offline ScreenAI, OneOCR, MeikiOCR, and VOCR alongside built-in LunaHook, Textractor, and Frida Agent with ScreenAI-assisted HookFinder.',
      }),
      to: '/docs/getting-text/choosing-a-method',
    },
    {
      icon: Layers,
      title: translate({ id: 'homepage.features.overlay.title', message: 'Transparent In-Game Overlay' }),
      desc: translate({
        id: 'homepage.features.overlay.desc',
        message: 'Instant dictionary popups via Yomitan, OwOtan, or Hachidori, Jiten Reader highlighting, auto-furigana & Chinese pinyin, VN Guide HUD, and Magpie support.',
      }),
      to: '/docs/features/overlay',
    },
    {
      icon: Gamepad2,
      title: translate({ id: 'homepage.features.gamepad.title', message: 'Full Gamepad Navigation' }),
      desc: translate({
        id: 'homepage.features.gamepad.desc',
        message: 'Play from the couch without touching a mouse. Jump by character or word token, look up definitions, grade Jiten words, and mine cards straight from your controller.',
      }),
      to: '/docs/features/overlay-gamepad',
    },
    {
      icon: Bot,
      title: translate({ id: 'homepage.features.ai.title', message: 'AI Translations & Explanations' }),
      desc: translate({
        id: 'homepage.features.ai.desc',
        message: 'Use Gemini, Groq, OpenAI, OpenRouter, Ollama, LM Studio, or DeepL for context-aware translations and on-demand grammar & nuance breakdowns.',
      }),
      to: '/docs/features/ai-features',
    },
    {
      icon: BarChart3,
      title: translate({ id: 'homepage.features.stats.title', message: 'Reading Stats, Library & Sync' }),
      desc: translate({
        id: 'homepage.features.stats.desc',
        message: 'Track characters read, reading speed, daily goals, 24 Kanji Grids, Anki impact, and sync natively with Kechimochi and Tadoku.',
      }),
      to: '/docs/features/stats-and-library',
    },
  ];

  return (
    <section className={`${styles.section} ${styles.sectionAlt}`}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            <Translate id="homepage.features.eyebrow">Core Capabilities</Translate>
          </span>
          <Heading as="h2" className={styles.sectionTitle}>
            <Translate id="homepage.features.title">
              Everything you need for game immersion
            </Translate>
          </Heading>
        </div>

        <div className={styles.bentoGrid}>
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.to} to={item.to} className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <Icon size={20} />
                </div>
                <Heading as="h3" className={styles.featureTitle}>
                  <span>{item.title}</span>
                  <ArrowRight size={15} className={styles.featureArrow} />
                </Heading>
                <p className={styles.cardBody}>{item.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BottomBannerSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.bottomGrid}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaIcon}>
              <Monitor size={22} />
            </div>
            <div>
              <Heading as="h3" className={styles.ctaTitle}>
                <Translate id="homepage.bottom.newUserTitle">
                  New to GameSentenceMiner?
                </Translate>
              </Heading>
              <p className={styles.ctaText}>
                <Translate id="homepage.bottom.newUserDesc">
                  Follow the 10-minute Quick Start guide to install GSM, complete the built-in setup wizard, and mine your first fully voiced card.
                </Translate>
              </p>
              <Link className={styles.ctaLink} to="/docs/getting-started">
                <Translate id="homepage.bottom.newUserLink">Start the walkthrough</Translate>{' '}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className={styles.legacyCard}>
            <div className={styles.legacyIcon}>
              <History size={22} />
            </div>
            <div>
              <Heading as="h3" className={styles.ctaTitle}>
                <Translate id="homepage.bottom.legacyTitle">
                  Still using the older Python / Electron version?
                </Translate>
              </Heading>
              <p className={styles.ctaText}>
                <Translate id="homepage.bottom.legacyDesc">
                  All previous guides remain archived in the Legacy Docs version, or check our migration guide to see what changed in the new desktop app.
                </Translate>
              </p>
              <div className={styles.legacyLinks}>
                <Link className={styles.ctaLink} to="/docs/legacy/overview">
                  <Translate id="homepage.bottom.legacyLink">Open Legacy Docs</Translate>{' '}
                  <ArrowRight size={15} />
                </Link>
                <Link className={styles.ctaLinkMuted} to="/docs/guides/plugins">
                  <Translate id="homepage.bottom.migrationLink">Migration guide</Translate>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'homepage.meta.title',
        message: 'Documentation',
      })}
      description={translate({
        id: 'homepage.meta.description',
        message: 'Human-readable guides for GameSentenceMiner — turn your gaming time into language fluency with built-in OCR, text hooking, in-game dictionary overlay, automatic Anki cards, and reading stats.',
      })}
    >
      <HeroSection />
      <main>
        <WorkflowSection />
        <FeaturesSection />
        <BottomBannerSection />
      </main>
    </Layout>
  );
}
