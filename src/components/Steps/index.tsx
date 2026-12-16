import React from 'react';
import styles from './styles.module.css';

export default function Steps({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return <div className={styles.steps}>{children}</div>;
}
