import { useState } from 'react';
import styles from './Gallery.module.css';

const photos = [
  { id: 1, src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80', alt: 'Restaurant interior ambience', span: 'tall' },
  { id: 2, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', alt: 'Delicious food spread', span: '' },
  { id: 3, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', alt: 'Fine dining setup', span: '' },
  { id: 4, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80', alt: 'Warm restaurant lighting', span: 'wide' },
  { id: 5, src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80', alt: 'Indian thali platter', span: '' },
  { id: 6, src: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80', alt: 'Misal pav dish', span: '' },
  { id: 7, src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80', alt: 'Bar drinks selection', span: '' },
  { id: 8, src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', alt: 'Biryani dish', span: 'tall' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Space & Food</span>
          <h2>A Glimpse Inside Devgiri</h2>
          <p>From our warm interiors to our signature dishes</p>
        </div>

        <div className={styles.grid}>
          {photos.map(p => (
            <div
              key={p.id}
              className={`${styles.item} ${p.span === 'tall' ? styles.tall : ''} ${p.span === 'wide' ? styles.wide : ''}`}
              onClick={() => setLightbox(p)}
            >
              <img src={p.src} alt={p.alt} loading="lazy" />
              <div className={styles.overlay}>
                <span className={styles.zoomIcon}>🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.close} onClick={() => setLightbox(null)}>✕</button>
          <img src={lightbox.src.replace('w=600', 'w=1200').replace('w=700', 'w=1400')} alt={lightbox.alt} />
          <p>{lightbox.alt}</p>
        </div>
      )}
    </section>
  );
}
