'use client';

import React, { useEffect, useState } from 'react';
import styles from './LinkFooter.module.css';
import Image from 'next/image';
import logo from '../public/assets/MorulabK.png';
import Link from 'next/link';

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
          <div className={styles.linkFooterIntroText}><Link href="https://moruton.booth.pm/">Avatar Booth.pm</Link></div>
          <div className={styles.linkFooterIntroText}><Link href="https://moruton-world.booth.pm/">World Gimmick</Link></div>
          <div className={styles.linkFooterIntroText}><Link href="https://discord.com/invite/GHJwmyTcfX">お問い合わせ</Link></div>
        </div>
        
        <div className={styles.linkFooterSNS}>
          <div className={styles.linkFooterIntroTitle}>SNS</div>
          <div className={styles.linkFooterIntroText}><Link href="https://x.com/Takochan6600">X</Link></div>
          <div className={styles.linkFooterIntroText}><Link href="https://note.com/mortonlaboratory">ノート</Link></div>
          <div className={styles.linkFooterIntroText}><Link href="https://www.youtube.com/@moruton-gu8gs">Youtube</Link></div>
          <div className={styles.linkFooterIntroText}><Link href="https://www.instagram.com/moruton_vrc/">Instagram</Link></div>
          <div className={styles.linkFooterIntroText}><Link href="https://www.tiktok.com/@moruton5">Tiktok</Link></div>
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
