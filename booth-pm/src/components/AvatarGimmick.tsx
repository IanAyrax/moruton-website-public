'use client';

import React, { useEffect, useState } from 'react';
import styles from './AvatarGimmick.module.css';
import Image from 'next/image';

const datas = [
  '/assets/avatar_gimmick/1.jpg',
  '/assets/avatar_gimmick/2.jpg',
  '/assets/avatar_gimmick/3.jpg',
];

const scrollMenu = (amount) => {
  const menu = document.getElementById("avatarGimmickImageList");
  menu.scrollBy({ left: amount, behavior: "smooth" });
};

const AvatarGimmick: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section
      className={styles.avatarGimmick}
      id="avatar"
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>モルラボのアバターギミック</div>
            <button className={styles.contentHeaderButton}>もっと見る</button>
        </div>
        
        <div className={styles.contentBox}>
            <div className={styles.contentBoxImages} id="avatarGimmickImageList">
                <img src={datas[0]} alt="item1" className={styles.contentBoxImage} />
                <img src={datas[1]} alt="item2" className={styles.contentBoxImage} />
                <img src={datas[2]} alt="item3" className={styles.contentBoxImage} />
                <img src={datas[0]} alt="item4" className={styles.contentBoxImage} />
                <img src={datas[1]} alt="item5" className={styles.contentBoxImage} />
                <img src={datas[2]} alt="item6" className={styles.contentBoxImage} />
            </div>    

            <div className={styles.contentFooter}>
              <button className={styles.arrowButton} onClick={() => scrollMenu(-500)}>
                  ◀
              </button>
              <button className={styles.arrowButton} onClick={() => scrollMenu(500)}>
                  ▶
              </button>
          </div>
        </div>
    </section>
  );
};

export default AvatarGimmick;
