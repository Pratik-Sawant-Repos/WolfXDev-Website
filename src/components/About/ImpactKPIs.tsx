import { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring } from 'framer-motion';
import styles from './AboutSections.module.css';

function Counter({ from, to, suffix = "", duration = 2 }: { from: number, to: number, suffix?: string, duration?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const spring = useSpring(from, { duration: duration * 1000, bounce: 0 });
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (inView) {
      spring.set(to);
    }
  }, [inView, spring, to]);

  useEffect(() => {
    return spring.on("change", (v) => {
      setDisplay(Math.round(v));
    });
  }, [spring]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export function ImpactKPIs() {
  const kpis = [
    { title: "Enterprise Solutions", value: 150, suffix: "+" },
    { title: "Business Automation", value: 500, suffix: "k+" },
    { title: "Customer Satisfaction", value: 99, suffix: "%" },
    { title: "Industry Expertise", value: 15, suffix: "+" },
  ];

  return (
    <section className={styles.kpiSection}>
      <div className={`container ${styles.kpiContainer}`}>
        <motion.h2 
          className={styles.sectionTitleCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Business Impact
        </motion.h2>

        <div className={styles.kpiGrid}>
          {kpis.map((kpi, i) => (
            <motion.div 
              key={kpi.title}
              className={styles.kpiCard}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className={styles.kpiValue}>
                <Counter from={0} to={kpi.value} suffix={kpi.suffix} />
              </div>
              <p className={styles.kpiTitle}>{kpi.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
