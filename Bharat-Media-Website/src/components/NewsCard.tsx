import Image from 'next/image';
import Link from 'next/link';
import styles from './NewsCard.module.css';

interface NewsCardProps {
  title: string;
  category: string;
  imageUrl: string;
  date: string;
  excerpt: string;
  isFeatured?: boolean;
}

export default function NewsCard({ title, category, imageUrl, date, excerpt, isFeatured = false }: NewsCardProps) {
  return (
    <article className={`${styles.card} ${isFeatured ? styles.featured : ''} glass animate-fade-in`}>
      <Link href="#" className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <Image 
            src={imageUrl} 
            alt={title} 
            fill 
            className={styles.image}
            sizes={isFeatured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
            priority={isFeatured}
          />
          <div className={styles.overlay}></div>
          <span className={styles.categoryBadge}>{category}</span>
        </div>
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.date}>{date}</span>
        </div>
        <h3 className={styles.title}>
          <Link href="#">{title}</Link>
        </h3>
        <p className={styles.excerpt}>{excerpt}</p>
        <Link href="#" className={styles.readMore}>
          Read Article &rarr;
        </Link>
      </div>
    </article>
  );
}
