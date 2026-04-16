'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const { tx } = useLanguage();
  const h = tx.hero;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className={styles.hero}>
      {/* ── Background Layers ── */}
      <div className={styles.caustics} aria-hidden />
      <div className={styles.bgGrid} aria-hidden />
      <div className={styles.orb + ' ' + styles.orb1} aria-hidden />
      <div className={styles.orb + ' ' + styles.orb2} aria-hidden />

      {/* ── Official Mascot Image ── */}
      <div className={styles.mascotWrap}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={styles.mascotImgContainer}
        >
          <Image 
            src="/open-claw-logo/openclaw.png" 
            alt="OpenClaw Logo" 
            width={180} 
            height={180} 
            priority
            className={styles.mascotImg}
          />
        </motion.div>
      </div>

      {/* ── Brand Content ── */}
      <div className={styles.brand}>
        <motion.h1 
          className={styles.wordmark}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className={styles.wordOpen}>Open</span>
          <span className={styles.wordClaw}>Claw</span>
        </motion.h1>

        <motion.p 
          className={styles.officialTagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {h.sub}
        </motion.p>

        <motion.div 
          className={styles.actions}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <motion.a 
            href="#how-it-works" 
            className={styles.btnPrimary}
            onClick={(e) => handleScroll(e, 'how-it-works')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {h.cta1}
          </motion.a>
          <motion.a 
            href="#cost" 
            className={styles.btnSecondary}
            onClick={(e) => handleScroll(e, 'cost')}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
            whileTap={{ scale: 0.95 }}
          >
            {h.cta2}
          </motion.a>
        </motion.div>
      </div>

      <motion.div 
        className={styles.scrollHint} 
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14m-7-7 7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
