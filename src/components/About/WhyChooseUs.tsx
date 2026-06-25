import { motion } from 'framer-motion';
import { Shield, Zap, Target, Users, Clock, Lightbulb } from 'lucide-react';
import styles from './AboutSections.module.css';

export function WhyChooseUs() {
  const features = [
    { title: "Business-First Thinking", desc: "Solutions driven by ROI and operational efficiency.", icon: Target },
    { title: "Future-Ready Architecture", desc: "Scalable systems built to grow with your enterprise.", icon: Zap },
    { title: "Reliable Delivery", desc: "On-time, milestone-based transparent delivery.", icon: Clock },
    { title: "Innovation", desc: "Applying the latest tech to solve traditional problems.", icon: Lightbulb },
    { title: "Security & QA", desc: "Enterprise-grade security and zero-defect quality.", icon: Shield },
    { title: "Long-Term Partnership", desc: "Dedicated support and continuous maintenance.", icon: Users },
  ];

  return (
    <section className={styles.whyChooseSection}>
      <div className={`container ${styles.whyChooseContainer}`}>
        <motion.h2 
          className={styles.sectionTitleCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Choose WolfX Dev
        </motion.h2>

        <div className={styles.featuresGrid}>
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={feature.title}
                className={styles.featureCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className={styles.featureIconWrapper}>
                  <Icon className={styles.featureIcon} size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
