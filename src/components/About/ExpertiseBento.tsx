import { motion } from 'framer-motion';
import { Database, LayoutTemplate, MonitorSmartphone, Server, Cpu, ShoppingCart, Smartphone, Globe } from 'lucide-react';
import styles from './AboutSections.module.css';

export function ExpertiseBento() {
  const expertise = [
    { title: "Enterprise Software", desc: "Custom ERP & CRM systems designed for complex business logic.", icon: Server, size: "large" },
    { title: "AI Automation", desc: "Intelligent workflows reducing manual operations.", icon: Cpu, size: "small" },
    { title: "Mobile Apps", desc: "Native & cross-platform mobile solutions.", icon: Smartphone, size: "medium" },
    { title: "Web Applications", desc: "High-performance, scalable SaaS platforms.", icon: MonitorSmartphone, size: "medium" },
    { title: "E-Commerce", desc: "Custom storefronts and payment integrations.", icon: ShoppingCart, size: "small" },
    { title: "Business Dashboards", desc: "Real-time analytics and data visualization.", icon: LayoutTemplate, size: "medium" },
    { title: "API Integration", desc: "Seamless third-party connectivity.", icon: Globe, size: "small" },
    { title: "Cloud Platforms", desc: "Secure, scalable cloud architecture.", icon: Database, size: "large" }
  ];

  return (
    <section className={styles.expertiseSection} id="expertise">
      <div className={`container ${styles.expertiseContainer}`}>
        <motion.h2 
          className={styles.sectionTitleCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Expertise
        </motion.h2>

        <div className={styles.bentoGrid}>
          {expertise.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={item.title}
                className={`${styles.bentoCard} ${styles[`bento_${item.size}`]}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <div className={styles.bentoGlow} />
                <div className={styles.bentoContent}>
                  <Icon size={32} className={styles.bentoIcon} />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
