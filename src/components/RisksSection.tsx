'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import styles from './RisksSection.module.css';

export default function RisksSection() {
  const { tx } = useLanguage();
  const r = tx.risks;

  return (
    <section className={styles.section} id="risks">
      <div className={styles.bgAccent} aria-hidden />

      <div className={styles.inner}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">{r.label}</p>
          <h2 className={styles.title}>
            {r.title} <span className="accent-text">{r.titleAccent}</span>
          </h2>
        </motion.div>

        <div className={styles.clawAccent} aria-hidden>
          <svg width="100" height="30" viewBox="0 0 100 30" fill="none">
            <motion.path 
              d="M5 2 C13 10 9 20 5 28" 
              stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            />
            <motion.path 
              d="M35 2 C43 10 39 20 35 28" 
              stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            />
            <motion.path 
              d="M65 2 C73 10 69 20 65 28" 
              stroke="var(--secondary)" strokeWidth="1.5" strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            />
          </svg>
        </div>

        <div className={styles.grid}>
          {r.items.map((item, i) => (
            <motion.div 
              key={i} 
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
            >
              <div className={styles.riskRow}>
                <span className={styles.riskIcon}>⚠</span>
                <div>
                  <p className={styles.riskLabel}>{r.riskLabel}</p>
                  <p className={styles.riskTitle}>{item.risk}</p>
                </div>
              </div>

              <div className={styles.divider} />

              <div className={styles.mitiRow}>
                <span className={styles.mitiIcon}>✓</span>
                <div>
                  <p className={styles.mitiLabel}>{r.mitiLabel}</p>
                  <p className={styles.mitiText}>{item.mitigation}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
