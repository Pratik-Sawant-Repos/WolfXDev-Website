import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import { useProjectInquiry } from '../context/ProjectInquiryContext';

export function Footer() {
  const { openModal } = useProjectInquiry();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>WolfX <span className={styles.dot}>.</span></div>
            <p className={styles.description}>
              Premium software engineering studio building digital products that power modern businesses.
            </p>
          </div>
          
          <div className={styles.linksGrid}>
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/blog">Blog</Link>
              <button 
                onClick={openModal} 
                style={{
                  background: 'none', 
                  border: 'none', 
                  color: 'inherit', 
                  padding: 0, 
                  font: 'inherit', 
                  cursor: 'pointer', 
                  textAlign: 'left',
                  display: 'inline-block'
                }}
              >
                Start a Project
              </button>
            </div>
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Services</h4>
              <Link to="/services/enterprise">Enterprise Software</Link>
              <Link to="/services/mobile">Mobile Applications</Link>
              <Link to="/services/saas">SaaS Platforms</Link>
              <Link to="/services/ai">AI Automation</Link>
            </div>
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Industries</h4>
              <Link to="/industries/healthcare">Healthcare</Link>
              <Link to="/industries/retail">Retail & E-commerce</Link>
              <Link to="/industries/finance">Finance</Link>
              <Link to="/industries/manufacturing">Manufacturing</Link>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} WolfX Dev. All rights reserved.
          </div>
          <div className={styles.legal}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
