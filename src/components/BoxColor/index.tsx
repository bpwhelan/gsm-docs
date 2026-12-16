import React from 'react';
import styles from './styles.module.css';

export type BoxColorName = 'green' | 'orange' | 'purple' | 'cyan' | 'black';

export interface BoxColorProps {
  color: BoxColorName;
  subtitle?: string;
  children: React.ReactNode;
}

export default function BoxColor({
  color,
  subtitle,
  children,
}: BoxColorProps): React.ReactElement {
  const badge = (
    <span className={`${styles.badge} ${styles[color]}`}>
      <span className={styles.swatch} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );

  if (!subtitle) {
    return badge;
  }

  return (
    <span className={styles.stack}>
      {badge}
      <span className={styles.subtitle}>{subtitle}</span>
    </span>
  );
}
