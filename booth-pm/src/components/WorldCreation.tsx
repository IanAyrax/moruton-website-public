'use client';

import React, { useEffect, useState } from 'react';
import styles from './WorldCreation.module.css';
import Image from 'next/image';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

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
      id="world"
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>モルラボのワールド</div>
            <button className={styles.contentHeaderButton}>もっと見る</button>
        </div>
        
        <div className={styles.contentBox}>
            <div className={styles.contentBoxImages} id="worldCreationImageList">
                <div className={styles.contentBoxCard}>
                  <img src={datas[0]} alt="item1" className={styles.contentBoxImage} />
                  <div className={styles.contentBoxCardText}>
                    <div className={styles.contentBoxCardTitle}>
                      Cozy Workspace
                    </div>
                    <div className={styles.contentBoxCardContent}>
                      「居心地の良い作業場所」 誰かを待つ間の作業場所や待ち合わせ場所に使ってください。
                    </div>
                  </div>
                </div>
                <div className={styles.contentBoxCard}>
                  <img src={datas[1]} alt="item1" className={styles.contentBoxImage} />
                  <div className={styles.contentBoxCardText}>
                    <div className={styles.contentBoxCardTitle}>
                      VRCくりえいてぃ部室
                    </div>
                    <div className={styles.contentBoxCardContent}>
                      クリエイター向けのグループインスタンス。画面共有機能やアバター展示機能があります。
                    </div>
                  </div>
                </div>
                <div className={styles.contentBoxCard}>
                  <img src={datas[2]} alt="item1" className={styles.contentBoxImage} />
                  <div className={styles.contentBoxCardText}>
                    <div className={styles.contentBoxCardTitle}>
                      よふかしと海-Midnight＆sea-
                    </div>
                    <div className={styles.contentBoxCardContent}>
                      初のフルスクラッチワールド
                    </div>
                  </div>
                </div>
                <div className={styles.contentBoxCard}>
                  <img src={datas[0]} alt="item1" className={styles.contentBoxImage} />
                  <div className={styles.contentBoxCardText}>
                    <div className={styles.contentBoxCardTitle}>
                      Cozy Workspace
                    </div>
                    <div className={styles.contentBoxCardContent}>
                      「居心地の良い作業場所」 誰かを待つ間の作業場所や待ち合わせ場所に使ってください。
                    </div>
                  </div>
                </div>
                <div className={styles.contentBoxCard}>
                  <img src={datas[0]} alt="item1" className={styles.contentBoxImage} />
                  <div className={styles.contentBoxCardText}>
                    <div className={styles.contentBoxCardTitle}>
                      Cozy Workspace
                    </div>
                    <div className={styles.contentBoxCardContent}>
                      「居心地の良い作業場所」 誰かを待つ間の作業場所や待ち合わせ場所に使ってください。
                    </div>
                  </div>
                </div>  
            </div>    

            <div className={styles.contentFooter}>
              <button className={styles.arrowButton} onClick={() => scrollMenu(-500)}>
                  <FaArrowLeft/>
              </button>
              <button className={styles.arrowButton} onClick={() => scrollMenu(500)}>
                  <FaArrowRight/>
              </button>
          </div>
        </div>
    </section>
  );
};

export default WorldCreation;
