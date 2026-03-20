import styles from './Services.module.css';

const services = [
  {
    icon: '🍽',
    title: 'Dine-In Experience',
    desc: 'Comfortable seating with separate family sections. Perfect for intimate meals and large gatherings alike.',
    points: ['Separate family section', 'Private dining units', 'Resto-bar facility'],
    cta: 'Reserve a Table',
    featured: false,
  },
  {
    icon: '🎉',
    title: 'Private Events',
    desc: 'Host birthdays, anniversaries, and family get-togethers in our exclusive private dining units.',
    points: ['Dedicated event space', 'Custom arrangements', 'Group dining packages'],
    cta: 'Enquire Now',
    featured: true,
    badge: 'Most Popular',
  },
  {
    icon: '🛵',
    title: 'Takeaway & Delivery',
    desc: 'Enjoy our authentic flavors at home. Quick pickup or doorstep delivery — same great taste.',
    points: ['Quick takeaway', 'Home delivery', 'Fresh & hot guaranteed'],
    cta: 'Order Now',
    featured: false,
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">How We Serve</span>
          <h2>Dining Your Way</h2>
          <p>Choose the experience that suits you best</p>
        </div>
        <div className={styles.grid}>
          {services.map(s => (
            <div key={s.title} className={`${styles.card} ${s.featured ? styles.featured : ''}`}>
              {s.badge && <div className={styles.badge}>{s.badge}</div>}
              <div className={styles.icon}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.points.map(p => (
                  <li key={p}><span className={styles.check}>✓</span>{p}</li>
                ))}
              </ul>
              <a href="#contact" className={`${styles.link} ${s.featured ? styles.linkFeatured : ''}`}>
                {s.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
