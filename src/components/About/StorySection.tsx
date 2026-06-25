import { motion } from 'framer-motion';
import styles from './AboutSections.module.css';

export function StorySection() {
  const highlightCards = [
    { title: "Business First", desc: "We align every technical decision with your business objectives." },
    { title: "Innovation Driven", desc: "Leveraging the latest technologies to keep you ahead." },
    { title: "Engineering Excellence", desc: "Clean, scalable, and maintainable code architecture." },
    { title: "Long-Term Partnership", desc: "We build relationships that last beyond deployment." }
  ];

  return (
    <section className={styles.storySection}>
      <div className={`container ${styles.storyContainer}`}>
        <div className={styles.storyLeft}>
          <motion.div 
            className={styles.storyImageContainer}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.imagePlaceholder}>
              {/* Illustration placeholder */}
              <div className={styles.meshGlow} />
            </div>
          </motion.div>
        </div>
        
        <div className={styles.storyRight}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            About WolfX Dev
          </motion.h2>
          
          <div className={styles.highlightCards}>
            {highlightCards.map((card, index) => (
              <motion.div 
                key={card.title}
                className={styles.highlightCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className={styles.cardGlow} />
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
