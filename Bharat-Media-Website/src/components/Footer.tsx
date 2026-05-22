import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brandSection}>
          <Link href="/" className={styles.logo}>
            Bharat <span className={styles.logoHighlight}>Media</span>
          </Link>
          <p className={styles.description}>
            Delivering premium, unbiased, and dynamic news coverage from India and around the globe.
          </p>
        </div>
        
        <div className={styles.linksSection}>
          <h4 className={styles.title}>Categories</h4>
          <ul className={styles.list}>
            <li><Link href="#">Politics</Link></li>
            <li><Link href="#">Technology</Link></li>
            <li><Link href="#">Business</Link></li>
            <li><Link href="#">Sports</Link></li>
          </ul>
        </div>

        <div className={styles.linksSection}>
          <h4 className={styles.title}>Company</h4>
          <ul className={styles.list}>
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Careers</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Bharat Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
