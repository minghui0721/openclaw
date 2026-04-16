'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import styles from './FeaturesSection.module.css';

export default function FeaturesSection() {
  const { tx } = useLanguage();
  const f = tx.features;

  return (
    <section className={styles.section} id="features">
      <div className={styles.inner}>
        {/* Header */}
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">{f.label}</p>
          <h2 className={styles.title}>
            {f.title} <span className="gradient-text">{f.titleAccent}</span>
          </h2>
        </motion.div>

        {/* Claw mark divider */}
        <div className={styles.clawDivider} aria-hidden>
          <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
            <motion.path 
              d="M4 2 C12 8 8 16 4 22" 
              stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            />
            <motion.path 
              d="M28 2 C36 8 32 16 28 22" 
              stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            />
            <motion.path 
              d="M52 2 C60 8 56 16 52 22" 
              stroke="var(--secondary)" strokeWidth="1.5" strokeLinecap="round" 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            />
          </svg>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {f.items.map((item, i) => (
            <motion.div 
              key={i} 
              className={`${styles.card} ${styles[item.accent as keyof typeof styles]}`}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={styles.cardIcon}>{item.icon}</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
