import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './AboutSections.module.css';

export function DevPhilosophy() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map vertical scroll to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

  const processSteps = [
    { title: "Understand", desc: "We start by deeply understanding your business, users, and market challenges before writing a single line of code." },
    { title: "Design", desc: "Creating high-fidelity prototypes and scalable system architectures tailored to your specific requirements." },
    { title: "Build", desc: "Developing secure, performant software using modern technologies and agile methodologies." },
    { title: "Test", desc: "Rigorous quality assurance, automated testing, and security audits to ensure zero-defect delivery." },
    { title: "Deploy", desc: "Seamless deployment to production environments with zero downtime and robust monitoring." },
    { title: "Support", desc: "Continuous maintenance, performance optimization, and feature scaling as your business grows." }
  ];

  return (
    <section ref={targetRef} className={styles.philosophySection}>
      <div className={styles.philosophySticky}>
        <div className={`container ${styles.philosophyHeader}`}>
          <motion.h2 className={styles.sectionTitleCenter}>
            Development Philosophy
          </motion.h2>
        </div>
        
        <div className={styles.horizontalScrollContainer}>
          <motion.div style={{ x }} className={styles.horizontalScrollTrack}>
            {processSteps.map((step, i) => (
              <div key={step.title} className={styles.processCard}>
                <div className={styles.processNum}>0{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
