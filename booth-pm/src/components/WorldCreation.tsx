'use client';

import React, { useEffect, useState } from 'react';
import styles from './WorldCreation.module.css';
import Image from 'next/image';

const datas = [
  '/assets/world_creation/1.png',
  '/assets/world_creation/2.png',
  '/assets/world_creation/3.png',
];

const scrollMenu = (amount) => {
  const menu = document.getElementById("worldCreationImageList");
  menu.scrollBy({ left: amount, behavior: "smooth" });
};

const WorldCreation: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section
      className={styles.worldCreation}
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>モルラボのワールド</div>
            <button className={styles.contentHeaderButton}>もっと見る</button>
        </div>
        
        <div className={styles.contentBox}>
            <div className={styles.contentBoxImages} id="worldCreationImageList">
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

export default WorldCreation;
