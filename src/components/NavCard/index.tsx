import React from 'react';
import Link from '@docusaurus/Link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  Cpu,
  Download,
  Film,
  Gamepad2,
  HelpCircle,
  Layers,
  Mic,
  Monitor,
  PauseCircle,
  RefreshCw,
  ScanText,
  Settings,
  Sliders,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import styles from './styles.module.css';

const ICONS = {
  book: BookOpen,
  bot: Bot,
  camera: Camera,
  check: CheckCircle2,
  cpu: Cpu,
  download: Download,
  film: Film,
  gamepad: Gamepad2,
  help: HelpCircle,
  layers: Layers,
  mic: Mic,
  monitor: Monitor,
  pause: PauseCircle,
  refresh: RefreshCw,
  scan: ScanText,
  settings: Settings,
  sliders: Sliders,
  sparkles: Sparkles,
  terminal: Terminal,
  wrench: Wrench,
  zap: Zap,
} as const;

export type NavIconName = keyof typeof ICONS;

export function CardGrid({
  children,
  columns = 2,
}: {
  children: React.ReactNode;
  columns?: 2 | 3;
}): React.ReactElement {
  return (
    <div className={columns === 3 ? styles.grid3 : styles.grid2}>
      {children}
    </div>
  );
}

export function NavCard({
  title,
  description,
  to,
  href,
  icon = 'book',
  badge,
}: {
  title: string;
  description: string;
  to?: string;
  href?: string;
  icon?: NavIconName;
  badge?: string;
}): React.ReactElement {
  const Icon = ICONS[icon] ?? BookOpen;
  const content = (
    <>
      <div className={styles.cardTop}>
        <div className={styles.iconBox}>
          <Icon size={19} />
        </div>
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
      <div className={styles.cardTitle}>
        <span>{title}</span>
        <ArrowRight size={15} className={styles.arrow} />
      </div>
      <p className={styles.cardDesc}>{description}</p>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.card}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={to || '/docs/overview'} className={styles.card}>
      {content}
    </Link>
  );
}
