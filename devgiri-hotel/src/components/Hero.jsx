import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.stars}>★★★★</span>
          <span>3.8 · 252+ Happy Diners</span>
        </div>
        <h1 className={styles.title}>
          Where Families Gather<br />
          <span className={styles.titleAccent}>&amp; Celebrations Begin</span>
        </h1>
        <p className={styles.sub}>
          Dombivli's Trusted Family Resto-Bar &nbsp;·&nbsp; Separate Family Sections &nbsp;·&nbsp; Private Dining Spaces
        </p>
        <div className={styles.actions}>
          <a href="#contact" className="btn btn-primary">Reserve Your Table</a>
          <a href="#menu" className="btn btn-outline">View Menu</a>
        </div>
        <div className={styles.tags}>
          <span>🍽 Dine-in</span>
          <span>🛍 Takeaway</span>
          <span>🛵 Delivery</span>
        </div>
      </div>
      <div className={styles.openBadge}>
        <span className={styles.dot} />
        Open Now · Closes 12 AM
      </div>
    </section>
  );
}
