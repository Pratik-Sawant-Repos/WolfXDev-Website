
import styles from './MobileMockup.module.css';

export function MobileMockup() {
  return (
    <div className={styles.phone}>
      <div className={styles.notch} />
      <div className={styles.screen}>
        {/* Mock UI specific to mobile */}
        <div className={styles.header}>
          <div className={styles.profile} />
          <div className={styles.menuIcon}>
            <div />
            <div />
            <div />
          </div>
        </div>
        
        <div className={styles.title}>Analytics</div>
        
        <div className={styles.card}>
          <div className={styles.cardLabel}>Weekly Users</div>
          <div className={styles.cardValue}>4,290</div>
          <div className={styles.chartLine}>
             <svg viewBox="0 0 100 20" preserveAspectRatio="none" style={{width: '100%', height: '100%'}}>
              <path d="M0 15 Q 10 5, 20 10 T 40 10 T 60 5 T 80 15 T 100 0" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.smallCard}>
            <div className={styles.iconBlue} />
            <div className={styles.label}>Sessions</div>
          </div>
          <div className={styles.smallCard}>
            <div className={styles.iconPurple} />
            <div className={styles.label}>Events</div>
          </div>
        </div>

      </div>
    </div>
  );
}
