'use client';

import React, { useEffect, useState } from 'react';
import styles from './About.module.css';
import Image from 'next/image';
import logo from '../public/assets/MorulabK.png';


const About: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section
      className={styles.about}
    >
        <div className={styles.aboutBox}>
            <div className={styles.aboutTitle}>モルラボのアバターギミック</div>
            <div className={styles.aboutText}>
                <p>VRCのアバターギミックが主です</p>
                <p>コンセプトは 「NewUserでも3ステップで導入出来る！」となっております。</p>
                <p>全ギミックModular Avatar対応 アバターに入れるだけで導入完了です。</p>
            </div>  
        </div>
        <Image src={logo} alt="Logo" width={450} height={450} className={styles.aboutLogo} />
    </section>
  );
};

export default About;
