import { motion } from 'framer-motion';
import styles from './AboutSections.module.css';

export function TeamSection() {
  const team = [
    { name: "Alex Sterling", role: "Solution Architect", exp: "12+ Years", skills: ["System Design", "Cloud", "Microservices"], desc: "Designs the backbone of our enterprise applications." },
    { name: "Sarah Chen", role: "UI/UX Lead", exp: "8+ Years", skills: ["Figma", "User Research", "Interaction"], desc: "Translates business needs into beautiful interfaces." },
    { name: "Marcus Johnson", role: "Backend Engineer", exp: "6+ Years", skills: ["Node.js", "Python", "PostgreSQL"], desc: "Ensures our systems are scalable and secure." },
    { name: "Elena Rodriguez", role: "Mobile Developer", exp: "5+ Years", skills: ["React Native", "Swift", "Kotlin"], desc: "Builds seamless cross-platform mobile experiences." },
    { name: "David Kim", role: "Frontend Developer", exp: "7+ Years", skills: ["React", "TypeScript", "GSAP"], desc: "Creates the interactive and engaging web layers." },
    { name: "Priya Patel", role: "QA Engineer", exp: "4+ Years", skills: ["Cypress", "Jest", "Manual"], desc: "Guarantees zero-defect delivery for all products." }
  ];

  return (
    <section className={styles.teamSection}>
      <div className={`container ${styles.teamContainer}`}>
        
        <div className={styles.teamHeader}>
          <motion.h2 
            className={styles.sectionTitleCenter}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet Our Team
          </motion.h2>
          
          <div className={styles.teamCounters}>
            <div className={styles.counterItem}>
              <span className={styles.counterNum}>40+</span>
              <span className={styles.counterLabel}>Experienced Professionals</span>
            </div>
            <div className={styles.counterItem}>
              <span className={styles.counterNum}>100%</span>
              <span className={styles.counterLabel}>Passionate Innovators</span>
            </div>
          </div>
        </div>

        <div className={styles.teamGrid}>
          {team.map((member, i) => (
            <motion.div 
              key={member.name}
              className={styles.teamCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className={styles.teamAvatar}>
                {/* Fallback to generic avatar styles if image generation fails */}
                <div className={styles.avatarPlaceholder} style={{ background: `hsl(${i * 60}, 70%, 20%)` }} />
              </div>
              <div className={styles.teamInfo}>
                <h3>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                
                <div className={styles.teamHiddenDetails}>
                  <p className={styles.teamExp}>{member.exp} Experience</p>
                  <p className={styles.teamDesc}>{member.desc}</p>
                  <div className={styles.teamSkills}>
                    {member.skills.map(skill => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
