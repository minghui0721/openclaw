'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import styles from './HowItWorksSection.module.css';

export default function HowItWorksSection() {
  const { tx } = useLanguage();
  const h = tx.howItWorks;

  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.bgAccent} aria-hidden />

      <motion.div 
        className={styles.inner}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className={styles.header}>
          <p className="section-label">{h.label}</p>
          <h2 className={styles.title}>
            {h.title} <span className="gradient-text">{h.titleAccent}</span>
          </h2>
        </div>

        <div className={styles.steps}>
          {h.steps.map((step, i) => (
            <motion.div 
              key={i} 
              className={styles.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className={styles.stepLeft}>
                <div className={styles.stepNumWrapper}>
                  <span className={styles.stepNum}>{step.num}</span>
                </div>
                {i < h.steps.length - 1 && <div className={styles.track} aria-hidden />}
              </div>

              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>

                {step.code && (
                  <div className={styles.codeBlock}>
                    <span className={styles.codePrompt}>$</span>
                    <code>{step.code}</code>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
