import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './AboutSections.module.css';
import { useProjectInquiry } from '../../context/ProjectInquiryContext';

export function HeroAbout() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const { openModal } = useProjectInquiry();

  return (
    <section className={styles.heroSection}>
      <motion.div className={styles.heroBackground} style={{ y, opacity }}>
        <div className={styles.meshGradient} />
        {/* Placeholder for generated illustration */}
        <div className={styles.heroImageOverlay} />
      </motion.div>

      <div className={`container ${styles.heroContainer}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={styles.heroContent}
        >
          <div className={styles.badge}>Premium Software Engineering Studio</div>
          <h1 className={styles.heroTitle}>
            Engineering Digital Experiences That <span className="text-gradient">Transform Businesses</span>
          </h1>
          <p className={styles.heroSubtitle}>
            From startups to enterprise, we design and build world-class digital products. No templates. Just pure, premium craftsmanship.
          </p>
          
          <div className={styles.heroActions}>
            <button className={styles.btnPrimary} onClick={openModal}>
              Start Your Project <ArrowRight size={18} />
            </button>
            <button className={styles.btnSecondary} onClick={() => {
              document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Explore Our Expertise
            </button>
          </div>
        </motion.div>

        <motion.div 
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className={styles.mouse}>
            <motion.div 
              className={styles.wheel}
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </div>
          <span>Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
