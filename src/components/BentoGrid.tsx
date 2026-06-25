import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './BentoGrid.module.css';

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export function BentoGrid({ children, className = '' }: BentoGridProps) {
  return (
    <div className={`${styles.grid} ${className}`}>
      {children}
    </div>
  );
}

interface BentoItemProps {
  children: ReactNode;
  className?: string;
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
  delay?: number;
}

export function BentoItem({ children, className = '', colSpan = 1, rowSpan = 1, delay = 0 }: BentoItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`${styles.item} ${styles[`colSpan${colSpan}`]} ${styles[`rowSpan${rowSpan}`]} ${className}`}
    >
      <div className={styles.inner}>
        {children}
      </div>
    </motion.div>
  );
}
