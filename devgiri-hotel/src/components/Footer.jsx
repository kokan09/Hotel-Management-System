import styles from './Footer.module.css';
import Logo from './Logo';

const quickLinks = ['About', 'Services', 'Menu', 'Why Choose Us', 'Reviews', 'Contact'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Logo light />
            <div>
              <span className={styles.logoEn}>Devgiri Hotel</span>
              <span className={styles.logoHi}>देवगिरी हॉटेल</span>
            </div>
          </div>
          <p>Dombivli's trusted family resto-bar. Where every meal is a celebration.</p>
          <div className={styles.social}>
            <a href="#" aria-label="Facebook" className={styles.socialBtn}>f</a>
            <a href="#" aria-label="Instagram" className={styles.socialBtn}>ig</a>
            <a href="https://wa.me/91XXXXXXXXXX" aria-label="WhatsApp" className={styles.socialBtn}>w</a>
          </div>
        </div>

        <div className={styles.links}>
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}>{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.contact}>
          <h4>Contact</h4>
          <p>📍 RH 21, near Shivai Balak School,<br />Phase II, MIDC, Dombivli East,<br />Maharashtra 421203</p>
          <p>🕐 Open Daily · Closes 12 AM</p>
          <p>📞 <a href="tel:+91XXXXXXXXXX">+91 XXXXX XXXXX</a></p>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2024 Devgiri Hotel. All rights reserved. | Dombivli East, Maharashtra</p>
      </div>
    </footer>
  );
}
