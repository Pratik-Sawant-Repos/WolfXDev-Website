import styles from './AboutSections.module.css';

export function TechCloud() {
  const techs = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { category: "Backend", items: ["Node.js", "Python", "Go", "PostgreSQL", "MongoDB", "Redis"] },
    { category: "Mobile", items: ["React Native", "Swift", "Kotlin", "Flutter"] },
    { category: "Cloud & DevOps", items: ["AWS", "Google Cloud", "Docker", "Kubernetes", "CI/CD"] },
  ];

  return (
    <section className={styles.techSection}>
      <div className={`container ${styles.techContainer}`}>
        <h2 className={styles.sectionTitleCenter}>Technologies We Master</h2>
        
        <div className={styles.techGrid}>
          {techs.map((group) => (
            <div key={group.category} className={styles.techGroup}>
              <h3>{group.category}</h3>
              <div className={styles.techItems}>
                {group.items.map(tech => (
                  <span key={tech} className={styles.techPill}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
