import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={`${styles.header} glass`}>
      <div className={`container ${styles.headerContainer}`}>
        <Link href="/" className={styles.logo}>
          Bharat <span className={styles.logoHighlight}>Media</span>
        </Link>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/" className={styles.navLink}>Home</Link></li>
            <li><Link href="#" className={styles.navLink}>India</Link></li>
            <li><Link href="#" className={styles.navLink}>World</Link></li>
            <li><Link href="#" className={styles.navLink}>Business</Link></li>
            <li><Link href="#" className={styles.navLink}>Tech</Link></li>
            <li><Link href="#" className={styles.navLink}>Sports</Link></li>
          </ul>
        </nav>
        <div className={styles.actions}>
          <button className="btn btn-primary">Subscribe</button>
        </div>
      </div>
    </header>
  );
}
