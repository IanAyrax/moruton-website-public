'use client';

import React, { useEffect, useState } from 'react';
import styles from './Hero.module.css';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../public/assets/dog_icon.png';

const images = [
  '/assets/banner/background.png',
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate image every 5 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentIndex(prev => (prev + 1) % images.length);
  //   }, 5000);
  //   return () => clearInterval(interval);
  // }, []);

  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${images[currentIndex]})` }}
    >
      {/* <div className={styles.overlay} />
      <div className={styles.content}>
        <h1>Welcome to the Frans Hals Museum</h1>
        <p>Discover Haarlem’s fine art legacy through centuries of masterpieces.</p>
        <Link href="/visit" className={styles.cta}>
          Plan your visit
        </Link>
      </div> */}
      <div className={styles.heroContent}>
        <Image src={logo} alt="Logo" width={350} height={350} />
        <div className={styles.contentStyleText}>
          <div className={styles.contentStyleTextMoruton}>MORUTON</div>
          <div className={styles.contentStyleTextLaboratory}>LABORATORY</div>
          <div className={styles.contentStyleTextMotto}>「 ギミックを誰でも簡単導入 」</div>
      </div>
        
        
      </div>

    </section>
  );
};

export default Hero;
