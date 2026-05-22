import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={`container ${styles.heroSection}`}>
          <div className={styles.heroHeader}>
            <h1 className={styles.heroTitle}>Top Stories Today</h1>
            <p className={styles.heroSubtitle}>Stay informed with the latest updates from India and the world.</p>
          </div>
          
          <div className="grid-news">
            <NewsCard 
              title="Innovation & The Digital Age: The Rise of Connected Intelligence"
              category="Technology"
              imageUrl="/breaking-news.png"
              date="May 22, 2026"
              excerpt="Explore how interconnected AI systems are reshaping the technological landscape and pushing the boundaries of what is possible in the digital age. A comprehensive look into the future of global connectivity."
              isFeatured={true}
            />
            
            <NewsCard 
              title="Global Summits Forge New Alliances for Climate Action"
              category="Politics"
              imageUrl="/politics-news.png"
              date="May 21, 2026"
              excerpt="Leaders gather at the Capitol to finalize a groundbreaking treaty aimed at reducing carbon emissions and promoting green energy initiatives worldwide."
            />
            
            <NewsCard 
              title="Stadium Lords: The Unstoppable Action in Last Night's Epic Game"
              category="Sports"
              imageUrl="/sports-news.png"
              date="May 20, 2026"
              excerpt="A thrilling recap of the championship match that kept fans on the edge of their seats until the very last second. Game changers and epic victories defined the night."
            />
            
            <NewsCard 
              title="Market Rally Continues As Tech Stocks Soar"
              category="Business"
              imageUrl="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop"
              date="May 19, 2026"
              excerpt="Investors show renewed confidence as major technology firms report earnings that far exceed Wall Street expectations, driving the index to record highs."
            />
            
            <NewsCard 
              title="Revolutionary AI Assistant Launched by DeepMind"
              category="Technology"
              imageUrl="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
              date="May 18, 2026"
              excerpt="The new agentic AI aims to change how we interact with codebase and complex problems, acting as a genuine pair programmer for software developers."
            />
          </div>
        </section>
        
        <section className={`container ${styles.newsletterSection}`}>
          <div className={`glass ${styles.newsletterCard}`}>
            <h2>Stay Ahead of the Curve</h2>
            <p>Subscribe to our daily newsletter and never miss a beat on the stories that matter.</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder="Enter your email address" className={styles.input} required />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
