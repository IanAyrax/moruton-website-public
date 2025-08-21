'use client';

import React, { useEffect, useState } from 'react';
import styles from './LinkFooter.module.css';
import Image from 'next/image';
import logo from '../public/assets/MorulabK.png';


const LinkFooter: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section
      className={styles.linkFooter}
    >
      <div className={styles.linkFooterContent}>
        <div className={styles.linkFooterIntro}>
          <div className={styles.linkFooterIntroTitle}>Moruton Laboratory</div>
          <div className={styles.linkFooterIntroText}>VRChatワールド制作やツール開発を行っています。あなただけの特別な空間をデーサインします。</div>
        </div>
        
        <div className={styles.linkFooterLink}>
          <div className={styles.linkFooterIntroTitle}>リンク</div>
          <div className={styles.linkFooterIntroText}>Avatar Booth.pm</div>
          <div className={styles.linkFooterIntroText}>World Gimmick</div>
          <div className={styles.linkFooterIntroText}>お問い合わせ</div>
        </div>
        
        <div className={styles.linkFooterSNS}>
          <div className={styles.linkFooterIntroTitle}>SNS</div>
          <div className={styles.linkFooterIntroText}>X</div>
          <div className={styles.linkFooterIntroText}>ノート</div>
          <div className={styles.linkFooterIntroText}>Youtube</div>
          <div className={styles.linkFooterIntroText}>Instagram</div>
          <div className={styles.linkFooterIntroText}>Tiktok</div>
        </div>
      </div>

      <div className={styles.linkFooterFooter}>
        <div className={styles.verticalLine}></div>
        <div>© 2025 Moruton Laboratory. All rights reserved.</div>
      </div>       
    </section>
  );
};

export default LinkFooter;
