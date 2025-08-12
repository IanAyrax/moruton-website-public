'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Navbar.module.css';
import logo from '../public/assets/dog_icon.png';
import { FaCog, FaGlobe, FaEnvelope } from 'react-icons/fa';

import LagguageToggle from './LanguageToggle';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollUp, setScrollUp] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollUp(currentY < lastScrollY || currentY < 10);
      setLastScrollY(currentY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`${styles.navbar} ${scrollUp ? styles.show : styles.hide}`}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <Link href="/">
            <Image src={logo} alt="Logo" width={90} height={90} />
            <div className={styles.logoText}>
              <div className={styles.brandName}>Moruton</div>
              <div className={styles.subName}>Laboratory</div>
            </div>
          </Link>
        </div>
        

        <nav className={styles.centerNav}>
          <div className={styles.centerNavSection}>
            <FaCog title="Settings" />
            <Link href="/gimmick">ツール＆ギミック</Link>
          </div>
          <div className={styles.centerNavSection}>
            <FaGlobe title="Language" />
            <Link href="/world">ワールドギミック</Link>
          </div>
          <div className={styles.centerNavSection}>
            <FaEnvelope title="Messages" />
            <Link href="/contactus">お問い合わせ</Link>
          </div>
        </nav>

        <LagguageToggle/>
        {/* <div className={styles.language}>
          <Link href="/">EN</Link>
          <Link href="/">JP</Link>
        </div> */}

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.showMenu : ''}`}>
        <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop Coffee</Link>
        <Link href="/blog" onClick={() => setMenuOpen(false)}>The Blog</Link>
        <Link href="/why-decaf" onClick={() => setMenuOpen(false)}>Why Decaf</Link>
        <Link href="/faqs" onClick={() => setMenuOpen(false)}>FAQs</Link>
      </div>
    </header>
  );
}
