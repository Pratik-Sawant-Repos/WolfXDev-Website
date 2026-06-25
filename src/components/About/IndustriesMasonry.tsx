import { motion } from 'framer-motion';
import styles from './AboutSections.module.css';

export function IndustriesMasonry() {
  const industries = [
    { title: "Jewellery", challenges: "Inventory tracking, security", solutions: "RFID ERP Systems", height: "300px" },
    { title: "Healthcare", challenges: "Patient data, compliance", solutions: "Secure Portals", height: "200px" },
    { title: "Manufacturing", challenges: "Supply chain visibility", solutions: "Warehouse Management", height: "250px" },
    { title: "Retail", challenges: "Omnichannel sales", solutions: "E-Commerce & POS", height: "350px" },
    { title: "Finance", challenges: "Real-time processing", solutions: "FinTech Platforms", height: "250px" },
    { title: "Logistics", challenges: "Route optimization", solutions: "Fleet Dashboards", height: "200px" },
  ];

  return (
    <section className={styles.masonrySection}>
      <div className={`container ${styles.masonryContainer}`}>
        <motion.h2 
          className={styles.sectionTitleCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Industries We Empower
        </motion.h2>

        <div className={styles.masonryGrid}>
          {industries.map((ind, i) => (
            <motion.div 
              key={ind.title}
              className={styles.masonryItem}
              style={{ minHeight: ind.height }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            >
              <div className={styles.masonryBg} style={{ background: `hsl(${200 + i * 20}, 70%, 15%)` }} />
              <div className={styles.masonryContent}>
                <h3>{ind.title}</h3>
                <div className={styles.masonryHidden}>
                  <p><strong>Challenges:</strong> {ind.challenges}</p>
                  <p><strong>Solutions:</strong> {ind.solutions}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
