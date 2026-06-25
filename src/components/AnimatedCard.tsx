import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './AnimatedCard.module.css';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedCard({ children, className = '', delay = 0 }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`${styles.card} ${className}`}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      {/* Subtle top border gradient highlight */}
      <div className={styles.highlight} />
      <div className={styles.inner}>
        {children}
      </div>
    </motion.div>
  );
}
