import { useState } from 'react';
import styles from './Contact.module.css';

const details = [
  { icon: '📍', label: 'Address', value: 'RH 21, near Shivai Balak School, Phase II, MIDC, Dombivli East, Maharashtra 421203' },
  { icon: '🕐', label: 'Hours', value: 'Open Daily · Closes 12:00 AM' },
  { icon: '📞', label: 'Phone', value: '+91 XXXXX XXXXX', href: 'tel:+91XXXXXXXXXX' },
  { icon: '🍽', label: 'Services', value: 'Dine-in · Takeaway · Delivery' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <span className="section-label">Find Us</span>
          <h2>Visit Devgiri Hotel</h2>
          <div className={styles.details}>
            {details.map(d => (
              <div key={d.label} className={styles.detailItem}>
                <span className={styles.detailIcon}>{d.icon}</span>
                <div>
                  <strong>{d.label}</strong>
                  {d.href
                    ? <p><a href={d.href}>{d.value}</a></p>
                    : <p>{d.value}</p>
                  }
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://www.google.com/maps/place/Devgiri+Hotel/@19.2044752,73.1011383,17z"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Get Directions
          </a>

          <div className={styles.mapEmbed}>
            <iframe
              title="Devgiri Hotel Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.8!2d73.0985634!3d19.2044752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7959b3a9c8a09%3A0xe97fbeac71bd54d3!2sDevgiri%20Hotel!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="260"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className={styles.formWrap}>
          <h3>Reserve Your Table</h3>
          {submitted ? (
            <div className={styles.success}>
              <span>🎉</span>
              <h4>Reservation Received!</h4>
              <p>We'll confirm your table shortly. See you soon at Devgiri Hotel!</p>
              <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Make Another</button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <input type="text" placeholder="Your Name" required />
                <input type="tel" placeholder="Phone Number" required />
              </div>
              <div className={styles.row}>
                <input type="date" required />
                <input type="time" required />
              </div>
              <select required defaultValue="">
                <option value="" disabled>Number of Guests</option>
                <option>1–2 Guests</option>
                <option>3–5 Guests</option>
                <option>6–10 Guests</option>
                <option>10+ Guests (Private Dining)</option>
              </select>
              <select defaultValue="">
                <option value="" disabled>Dining Preference</option>
                <option>Family Section</option>
                <option>Private Dining Unit</option>
                <option>Regular Seating</option>
              </select>
              <textarea placeholder="Special requests or occasion details..." rows={3} />
              <button type="submit" className="btn btn-primary btn-full">Confirm Reservation</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
