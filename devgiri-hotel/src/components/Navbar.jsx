import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import Logo from './Logo';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = () => setOpen(false);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo}>
          <Logo light={!scrolled} />
          <div className={styles.logoText}>
            <span className={styles.logoEn}>Devgiri Hotel</span>
            <span className={styles.logoHi}>देवगिरी हॉटेल</span>
          </div>
        </a>

        <nav className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={handleLink}>{l.label}</a>
          ))}
          <a href="#contact" className={styles.navCta} onClick={handleLink}>Reserve Table</a>
        </nav>

        <button
          className={`${styles.hamburger} ${open ? styles.active : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
