'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import styles from './CostSection.module.css';

const PRICES = {
  macMini: 2499,
  cloudMonthly: 150,
};

function fmt(n: number) {
  return 'RM ' + Math.round(n).toLocaleString('en-MY');
}

export default function CostSection() {
  const { tx } = useLanguage();
  const c = tx.cost;

  const [useMac, setUseMac] = useState(true);
  const [aiBudget, setAiBudget] = useState(100);

  const hwValue = useMac ? PRICES.macMini : PRICES.cloudMonthly;
  const total = hwValue + aiBudget;

  return (
    <section className={styles.section} id="cost">
      <div className={styles.bgAccent} aria-hidden />

      <motion.div 
        className={styles.inner}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className={styles.header}>
          <p className="section-label">{c.label}</p>
          <h2 className={styles.title}>
            {c.title} <span className="gradient-text">{c.titleAccent}</span>
          </h2>
        </div>

        <div className={styles.mathContainer}>
          {/* ── PART 1: Hardware ── */}
          <motion.div 
            className={`${styles.mathCard} ${styles.hwCard}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className={styles.mathLabel}>{c.hardwareLabel}</p>
            <div className={styles.hwToggle}>
              <button
                className={`${styles.hwBtn} ${useMac ? styles.active : ''}`}
                onClick={() => setUseMac(true)}
              >
                <strong>{c.macHead}</strong>
                <span>{fmt(PRICES.macMini)} One-time</span>
              </button>
              <button
                className={`${styles.hwBtn} ${!useMac ? styles.active : ''}`}
                onClick={() => setUseMac(false)}
              >
                <strong>{c.cloudHead}</strong>
                <span>{fmt(PRICES.cloudMonthly)} / mo</span>
              </button>
            </div>
            <div className={styles.mathValue}>{fmt(hwValue)}</div>
          </motion.div>

          <div className={styles.mathOperator}>+</div>

          {/* ── PART 2: AI Budget ── */}
          <motion.div 
            className={`${styles.mathCard} ${styles.aiCard}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className={styles.mathLabel}>{c.aiLabel}</p>
            <p className={styles.aiSub}>{c.aiSub}</p>
            <div className={styles.aiControl}>
              <input
                type="range" min="10" max="500" step="10"
                value={aiBudget}
                onChange={(e) => setAiBudget(Number(e.target.value))}
                className={styles.mathSlider}
              />
              <div className={styles.mathValue}>{fmt(aiBudget)}</div>
            </div>
          </motion.div>

          <div className={styles.mathOperator}>=</div>

          {/* ── PART 3: Total ── */}
          <motion.div 
            className={`${styles.mathCard} ${styles.totalCard}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className={styles.mathLabel}>{c.totalLabel}</p>
            <div className={styles.grandTotal}>{fmt(total)}</div>
            <p className={styles.totalDetail}>
              {useMac
                ? `${fmt(PRICES.macMini)} ${c.oneTime} + ${fmt(aiBudget)} Operations`
                : `${fmt(PRICES.cloudMonthly + aiBudget)} Monthly Total`
              }
            </p>
          </motion.div>
        </div>

        <p className={styles.note}>{c.note}</p>
      </motion.div>
    </section>
  );
}
