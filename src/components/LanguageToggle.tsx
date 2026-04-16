'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import styles from './LanguageToggle.module.css';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className={styles.toggle}>
      <button
        className={`${styles.btn} ${lang === 'en' ? styles.active : ''}`}
        onClick={() => setLang('en')}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className={styles.sep} />
      <button
        className={`${styles.btn} ${lang === 'zh' ? styles.active : ''}`}
        onClick={() => setLang('zh')}
        aria-label="切换至中文"
      >
        中文
      </button>
    </div>
  );
}
