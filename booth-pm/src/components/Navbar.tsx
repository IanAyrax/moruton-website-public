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

  const [activeLang, setActiveLang] = useState("JP");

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
            <Image src={logo} alt="Logo" className={styles.logoSize} />
            <div className={styles.logoText}>
              <div className={styles.brandName}>Moruton</div>
              <div className={styles.subName}>Laboratory</div>
            </div>
          </Link>
        </div>
        

        <nav className={styles.centerNav}>
          <div className={styles.centerNavSection}>
            <FaCog title="Settings" />
            <Link href="#avatar" scroll={true}>ツール＆ギミック</Link>
          </div>
          <div className={styles.centerNavSection}>
            <FaGlobe title="Language" />
            <Link href="#world" scroll={true}>ワールドギミック</Link>
          </div>
          <div className={styles.centerNavSection}>
            <FaEnvelope title="Messages" />
            <Link href="#contactus" scroll={true}>お問い合わせ</Link>
          </div>
        </nav>

        <div className={styles.language}>
          <LagguageToggle 
            activeLang={activeLang}
            setActiveLang={setActiveLang}/>
        </div>
        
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
        <div className={styles.centerNavSection}>
          <FaCog title="Settings" color='black'/>
          <Link href="#avatar" scroll={true}>ツール＆ギミック</Link>
        </div>
        
        <div className={styles.centerNavSection}>
          <FaGlobe title="Language" color='black'/>
          <Link href="#world" scroll={true}>ワールドギミック</Link>
        </div>
        
        <div className={styles.centerNavSection}>
          <FaEnvelope title="Messages" color='black'/>
          <Link href="#contactus" scroll={true}>お問い合わせ</Link>
        </div>
        
        <div className={styles.languageMobile}>
          <LagguageToggle 
            activeLang={activeLang}
            setActiveLang={setActiveLang}/>
        </div>  
      </div>
    </header>
  );
}
