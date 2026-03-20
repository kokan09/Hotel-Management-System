import styles from './About.module.css';

const stats = [
  { num: '252+', label: 'Reviews' },
  { num: '3', label: 'Dining Zones' },
  { num: '12AM', label: 'Closing Time' },
];

export default function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className={`container ${styles.grid}`}>
        <div className={styles.imageWrap}>
          <div className={styles.imageBg}>
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
              alt="Devgiri Hotel dining interior"
              className={styles.realImg}
            />
          </div>
          <div className={styles.accentCard}>
            <span className={styles.accentStar}>⭐ 3.8</span>
            <p>Google Rating</p>
          </div>
          <div className={styles.accentCard2}>
            <span>252+</span>
            <p>Happy Reviews</p>
          </div>
        </div>

        <div className={styles.text}>
          <span className="section-label">Our Story</span>
          <h2>Your Neighborhood<br />Dining Destination</h2>
          <p>
            At Devgiri Hotel, we understand that dining is more than just food — it's about creating memories.
            Located in the heart of MIDC Dombivli East, we've been serving families and friends with authentic
            flavors, warm hospitality, and a comfortable ambience that makes everyone feel at home.
          </p>
          <p>
            Whether it's a casual meal, a family celebration, or a gathering with friends, our separate family
            sections and private dining units ensure your experience is exactly what you deserve.
          </p>
          <div className={styles.stats}>
            {stats.map(s => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn btn-primary">Book a Table</a>
        </div>
      </div>
    </section>
  );
}
