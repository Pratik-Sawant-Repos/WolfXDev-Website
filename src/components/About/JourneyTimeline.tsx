import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import styles from './AboutSections.module.css';

export function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const nodes = [
    { title: "Idea", desc: "Understanding your vision and defining the strategy." },
    { title: "Research", desc: "Deep diving into the market and technical constraints." },
    { title: "Growth", desc: "Iterative development to ensure scalable foundations." },
    { title: "Projects", desc: "Delivering high-quality software consistently." },
    { title: "Innovation", desc: "Applying cutting-edge technologies like AI." },
    { title: "Future", desc: "Long-term partnership and continuous improvement." }
  ];

  return (
    <section className={styles.timelineSection} ref={containerRef}>
      <div className={`container ${styles.timelineContainer}`}>
        <motion.h2 
          className={styles.sectionTitleCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Journey
        </motion.h2>

        <div className={styles.timeline}>
          {/* Background Line */}
          <div className={styles.timelineLineBg} />
          
          {/* Animated Fill Line */}
          <motion.div 
            className={styles.timelineLineFill} 
            style={{ scaleY, transformOrigin: 'top' }} 
          />

          <div className={styles.timelineNodes}>
            {nodes.map((node, i) => {
              // Calculate opacity based on scroll progress to reveal nodes
              const nodeProgress = i / (nodes.length - 1);
              const nodeOpacity = useTransform(scrollYProgress, 
                [nodeProgress - 0.1, nodeProgress], 
                [0.3, 1]
              );
              
              return (
                <motion.div key={node.title} className={styles.timelineNodeContainer}>
                  <motion.div className={styles.timelineDot} style={{ opacity: nodeOpacity }}>
                    <div className={styles.timelineDotInner} />
                  </motion.div>
                  <motion.div 
                    className={styles.timelineContent}
                    style={{ opacity: nodeOpacity }}
                  >
                    <h3>{node.title}</h3>
                    <p>{node.desc}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
