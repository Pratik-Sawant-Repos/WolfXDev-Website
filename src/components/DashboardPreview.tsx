
import { motion } from 'framer-motion';
import styles from './DashboardPreview.module.css';
import { Activity, Users, DollarSign, ArrowUpRight } from 'lucide-react';

export function DashboardPreview() {
  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.avatar} />
          <div>
            <div className={styles.greeting}>Welcome back</div>
            <div className={styles.title}>Acme Corp Dashboard</div>
          </div>
        </div>
        <div className={styles.date}>Today, Oct 24</div>
      </div>

      {/* Stats Row */}
      <div className={styles.statsGrid}>
        <StatCard icon={<DollarSign size={18} />} label="Total Revenue" value="$128,450" trend="+14.2%" />
        <StatCard icon={<Users size={18} />} label="Active Users" value="8,450" trend="+5.4%" />
        <StatCard icon={<Activity size={18} />} label="System Uptime" value="99.99%" trend="+0.0%" neutral />
      </div>

      {/* Chart Area */}
      <div className={styles.chartArea}>
        <div className={styles.chartHeader}>
          <div className={styles.chartTitle}>Revenue Over Time</div>
          <div className={styles.chartTabs}>
            <span className={styles.activeTab}>1W</span>
            <span>1M</span>
            <span>1Y</span>
          </div>
        </div>
        <div className={styles.chartVisual}>
          <motion.div 
            className={styles.chartLine}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ originX: 0 }}
          >
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className={styles.svgLine}>
              <path d="M0 30 Q 10 20, 20 25 T 40 15 T 60 20 T 80 5 T 100 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, neutral = false }: any) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statHeader}>
        <div className={styles.iconWrapper}>{icon}</div>
        <div className={`${styles.trend} ${neutral ? styles.trendNeutral : styles.trendPositive}`}>
          {trend} <ArrowUpRight size={14} />
        </div>
      </div>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}
