'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import styles from './WhatIsSection.module.css';

export default function WhatIsSection() {
  const { tx } = useLanguage();
  const w = tx.what;

  return (
    <section className={styles.section} id="what">
      <motion.div 
        className={styles.inner}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >

        {/* Left — copy */}
        <div className={styles.copy}>
          <p className="section-label">{w.label}</p>
          <h2 className={styles.title}>
            {w.title.split('\n').map((line, i) => (
              i === 1
                ? <span key={i} className="gradient-text">{line}</span>
                : <span key={i}>{line}<br /></span>
            ))}
          </h2>
          <p className={styles.desc}>{w.desc}</p>
          <div className={styles.pills}>
            {w.pills.map((p, i) => (
              <span key={i} className={styles.pill}>{p}</span>
            ))}
          </div>
        </div>

        {/* Right — diagram */}
        <div className={styles.diagram}>
          {/* Center node */}
          <motion.div 
            className={styles.centerNode}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className={styles.centerIcon}>🦾</span>
            <span className={styles.centerLabel}>OpenClaw</span>
          </motion.div>

          {/* Connecting lines + peripheral nodes */}
          {[
            { icon: '🧠', label: 'AI Model', pos: 'top'    },
            { icon: '📡', label: 'Sensors',  pos: 'right'  },
            { icon: '🖥', label: 'Your Mac', pos: 'bottom' },
            { icon: '📱', label: 'Alerts',   pos: 'left'   },
          ].map((node, i) => (
            <motion.div 
              key={node.pos} 
              className={`${styles.node} ${styles[node.pos]}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <div className={styles.nodeLine} aria-hidden />
              <div className={styles.nodeCard}>
                <span>{node.icon}</span>
                <span className={styles.nodeLabel}>{node.label}</span>
              </div>
            </motion.div>
          ))}

          {/* Orbit ring */}
          <div className={styles.orbit} aria-hidden />
        </div>
      </motion.div>
    </section>
  );
}
