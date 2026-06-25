import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import styles from './AboutSections.module.css';
import { useProjectInquiry } from '../../context/ProjectInquiryContext';

export function FinalCTA() {
  const { openModal } = useProjectInquiry();

  return (
    <section className={styles.finalCtaSection}>
      <div className={styles.finalCtaBg} />
      
      <div className={`container ${styles.finalCtaContainer}`}>
        <div className={styles.finalCtaContent}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Let's Build Something <br/><span className="text-gradient">Extraordinary Together</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Whether you're launching a startup, modernizing your enterprise, or building the next generation of digital products, WolfX Dev is ready to become your long-term technology partner.
          </motion.p>
          
          <motion.div 
            className={styles.finalCtaActions}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <button className={styles.btnPrimaryLg} onClick={openModal}>
              Start Your Project <ArrowRight size={20} />
            </button>
            <button className={styles.btnSecondaryLg} onClick={openModal}>
              <Calendar size={20} /> Schedule a Discovery Call
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
