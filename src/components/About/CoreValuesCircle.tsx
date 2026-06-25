import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './AboutSections.module.css';

export function CoreValuesCircle() {
  const values = [
    { id: 'innovation', title: "Innovation", desc: "We constantly explore emerging technologies to find better ways to solve complex business challenges." },
    { id: 'excellence', title: "Excellence", desc: "We deliver software that meets the highest standards of code quality, performance, and design." },
    { id: 'transparency', title: "Transparency", desc: "Honest communication, clear timelines, and open collaboration throughout the entire project lifecycle." },
    { id: 'partnership', title: "Partnership", desc: "We don't just write code; we work alongside our clients as a long-term technology partner." },
    { id: 'growth', title: "Growth", desc: "Our ultimate goal is to help your business achieve sustainable success through digital transformation." },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.coreValuesSection}>
      <div className={`container ${styles.coreValuesContainer}`}>
        <motion.h2 
          className={styles.sectionTitleCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Core Values
        </motion.h2>

        <div className={styles.circleLayout}>
          <div className={styles.circleCenter}>
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeIndex}
                className={styles.circleCenterContent}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <h3>{values[activeIndex].title}</h3>
                <p>{values[activeIndex].desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={styles.circleNodes}>
            {values.map((val, i) => {
              // Position nodes in a circle using CSS variables
              const angle = (i * (360 / values.length)) - 90; // -90 to start at top
              const isSelected = i === activeIndex;
              return (
                <div 
                  key={val.id}
                  className={`${styles.circleNode} ${isSelected ? styles.activeNode : ''}`}
                  style={{ '--angle': `${angle}deg` } as any}
                  onMouseEnter={() => setActiveIndex(i)}
                >
                  <div className={styles.nodeInner}>
                    <span>{val.title}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
