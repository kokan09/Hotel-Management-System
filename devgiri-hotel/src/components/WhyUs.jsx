import styles from './WhyUs.module.css';

const reasons = [
  { icon: '👨👩👧👦', title: 'Separate Family Sections', desc: 'Dine comfortably with your loved ones in our dedicated family area — relaxed, private, and welcoming.' },
  { icon: '🎊', title: 'Private Dining Units', desc: 'Host birthdays, anniversaries, and gatherings in our exclusive private spaces designed for celebrations.' },
  { icon: '✅', title: 'Consistent Quality', desc: 'Fresh ingredients, authentic recipes, and consistent flavors that keep our guests coming back.' },
  { icon: '🤝', title: 'Attentive Service', desc: 'Our team ensures your experience is smooth, warm, and enjoyable from the moment you arrive.' },
  { icon: '📍', title: 'Convenient Location', desc: 'Easily accessible in MIDC Phase II, Dombivli East — near Shivai Balak School with ample parking.' },
  { icon: '🕛', title: 'Open Until Midnight', desc: 'We\'re open until 12 AM so you can enjoy a relaxed dinner without watching the clock.' },
];

export default function WhyUs() {
  return (
    <section className={`section ${styles.section}`} id="why-us">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-label section-label--light">Our Promise</span>
          <h2>Why Families Trust<br />Devgiri Hotel</h2>
          <p>Six reasons our guests keep coming back</p>
        </div>
        <div className={styles.grid}>
          {reasons.map(r => (
            <div key={r.title} className={styles.card}>
              <span className={styles.icon}>{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
