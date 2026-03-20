import styles from './FeaturesBar.module.css';

const features = [
  { icon: '👨‍👩‍👧‍👦', title: 'Separate Family Section', desc: 'Comfortable, private dining for families' },
  { icon: '🎉', title: 'Private Party Halls', desc: 'Exclusive spaces for your celebrations' },
  { icon: '👨‍🍳', title: 'Quality Food & Service', desc: 'Fresh ingredients, authentic flavors' },
];

export default function FeaturesBar() {
  return (
    <section className={styles.bar}>
      <div className={`container ${styles.grid}`}>
        {features.map(f => (
          <div key={f.title} className={styles.item}>
            <span className={styles.icon}>{f.icon}</span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
