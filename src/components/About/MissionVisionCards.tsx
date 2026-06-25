import { motion } from 'framer-motion';
import styles from './AboutSections.module.css';

export function MissionVisionCards() {
  return (
    <section className={styles.mvSection}>
      <div className={`container ${styles.mvContainer}`}>
        
        <motion.div 
          className={styles.mvCard}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          whileHover={{ y: -10 }}
        >
          <div className={styles.mvCardGlow} />
          <h2 className={styles.mvTitle}>Mission</h2>
          <p className={styles.mvDesc}>
            To engineer high-performance, scalable digital solutions that empower businesses to operate more efficiently, connect with their customers, and achieve sustainable growth.
          </p>
        </motion.div>

        <motion.div 
          className={styles.mvCard}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ y: -10 }}
        >
          <div className={styles.mvCardGlow} />
          <h2 className={styles.mvTitle}>Vision</h2>
          <p className={styles.mvDesc}>
            To become a globally recognized software engineering studio known for uncompromised quality, relentless innovation, and acting as a true technology partner.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
