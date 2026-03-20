import styles from './CTABanner.module.css';

export default function CTABanner() {
  return (
    <section className={styles.banner}>
      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <h2>Ready for a Memorable Meal?</h2>
          <p>Reserve your table or order for delivery today — we're open until midnight.</p>
        </div>
        <div className={styles.actions}>
          <a href="#contact" className="btn btn-primary">Book a Table</a>
          <a href="tel:+91XXXXXXXXXX" className="btn btn-outline-light">📞 Call to Order</a>
        </div>
      </div>
    </section>
  );
}
