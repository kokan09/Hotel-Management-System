import { useState } from 'react';
import styles from './Menu.module.css';

const items = [
  { id: 1, cat: 'veg',    img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', badge: '🟢 Veg',     title: 'Special Thali',   desc: 'A wholesome spread of dal, sabzi, rice, roti & dessert' },
  { id: 2, cat: 'nonveg', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', badge: '🔴 Non-Veg', title: 'Chicken Curry',   desc: 'Rich, aromatic Maharashtrian-style chicken curry' },
  { id: 3, cat: 'veg',    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', badge: '🟢 Veg',     title: 'Paneer Masala',   desc: 'Creamy paneer in a spiced tomato-onion gravy' },
  { id: 4, cat: 'nonveg', img: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=400&q=80', badge: '🔴 Non-Veg', title: 'Mutton Rassa',    desc: 'Traditional Kolhapuri-style mutton in fiery red gravy' },
  { id: 5, cat: 'veg',    img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', badge: '🟢 Veg',     title: 'Misal Pav',       desc: 'Spicy sprouted lentil curry with pav — a Maharashtrian classic' },
  { id: 6, cat: 'drinks', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', badge: '🍹 Drinks',  title: 'Juices & Bar',    desc: 'Refreshing beverages and a curated bar selection' },
  { id: 7, cat: 'veg',    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', badge: '🟢 Veg',     title: 'Veg Biryani',     desc: 'Fragrant basmati rice with seasonal vegetables & whole spices' },
  { id: 8, cat: 'nonveg', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', badge: '🔴 Non-Veg', title: 'Prawn Masala',    desc: 'Coastal-style prawns in a coconut-based spicy gravy' },
];

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'veg', label: '🟢 Vegetarian' },
  { key: 'nonveg', label: '🔴 Non-Veg' },
  { key: 'drinks', label: '🍹 Drinks' },
];

export default function Menu() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? items : items.filter(i => i.cat === active);

  return (
    <section className={`section ${styles.menuSection}`} id="menu">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Menu</span>
          <h2>Flavors That Bring You Back</h2>
          <p>From traditional thalis to specialty dishes — something for everyone</p>
        </div>

        <div className={styles.tabs}>
          {tabs.map(t => (
            <button
              key={t.key}
              className={`${styles.tab} ${active === t.key ? styles.tabActive : ''}`}
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map(item => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardImg}>
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
              <div className={styles.cardInfo}>
                <span className={styles.cardBadge}>{item.badge}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <a href="#contact" className="btn btn-primary">Get Full Menu</a>
        </div>
      </div>
    </section>
  );
}
