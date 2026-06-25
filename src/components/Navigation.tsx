import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Navigation.module.css';
import { useProjectInquiry } from '../context/ProjectInquiryContext';

interface NavigationProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navigation({ theme, toggleTheme }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { openModal } = useProjectInquiry();
  
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ['rgba(var(--bg-primary-rgb), 0)', 'var(--bg-glass)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      style={{ background: navBackground }}
    >
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          WolfX <span className={styles.dot}>.</span>
        </Link>
        
        <div className={styles.links}>
          <Link to="/services" className={styles.link}>Services</Link>
          <Link to="/industries" className={styles.link}>Industries</Link>
          <Link to="/work" className={styles.link}>Work</Link>
          <Link to="/process" className={styles.link}>Process</Link>
          <Link to="/about" className={styles.link}>About</Link>
        </div>

        <div className={styles.actions}>
          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className={styles.cta} onClick={openModal}>
            Start a Project
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
