'use client';

import { version as appVersion } from '../package.json';
import Dialog from './Dialog';
import LibraryLicenses from './LibraryLicenses';
import Logo from './Logo';
import styles from './AboutDialog.module.css';

export default function AboutDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog
      title="AiPE"
      label="About AiPE"
      icon={<Logo size={20} />}
      compact
      wide
      onClose={onClose}
    >
      <div className={styles.introduction}>
        <p className={styles.descriptor}>Artificial Intelligence for Power Electronics</p>
        <p className={styles.version}>Intelligent electronics engineering. · Version {appVersion}</p>
      </div>
      <LibraryLicenses />
    </Dialog>
  );
}
