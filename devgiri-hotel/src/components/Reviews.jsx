import styles from './Reviews.module.css';

const reviews = [
  {
    initials: 'SP',
    name: 'Surendra Patil',
    meta: 'Local Guide · 30 reviews',
    stars: 5,
    text: '"Nice Family Resto Bar to hangout with friends and family. It has a separate family section. The food quality and service is pretty good. A must try for all."',
  },
  {
    initials: 'ND',
    name: 'Nishad Dixit',
    meta: 'Local Guide · 11 reviews',
    stars: 4,
    text: '"Food quantity is good, price is reasonable. Taste is nice. The ambience is decent and the separate family section is a great touch for families."',
    featured: true,
  },
  {
    initials: 'KN',
    name: 'Kiran Nikam',
    meta: 'Local Guide · 79 reviews',
    stars: 4,
    text: '"A bit expensive but food quality and ambience is good. Great place for family dinners and get-togethers. Would recommend for special occasions."',
  },
];

const tags = ['🍽 Great Thali', '✅ Good Food Quality', '👨‍👩‍👧 Family Friendly', '🎉 Private Dining'];

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Testimonials</span>
          <h2>What Our Guests Say</h2>
          <div className={styles.overallRating}>
            <span className={styles.bigRating}>3.8</span>
            <div>
              <div className={styles.starsRow}>★★★★☆</div>
              <p>Based on 252 Google Reviews</p>
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          {reviews.map(r => (
            <div key={r.name} className={`${styles.card} ${r.featured ? styles.featured : ''}`}>
              <div className={styles.stars}>
                {'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}
              </div>
              <p className={styles.text}>{r.text}</p>
              <div className={styles.reviewer}>
                <div className={`${styles.avatar} ${r.featured ? styles.avatarFeatured : ''}`}>
                  {r.initials}
                </div>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.meta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.tags}>
          {tags.map(t => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
