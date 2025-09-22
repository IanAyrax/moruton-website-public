'use client';

import React, { useEffect, useState } from 'react';
import styles from './WorldCreation.module.css';
import Image from 'next/image';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const WorldCreation: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const datas = [
    {
      title : 'Cozy Workspace',
      description : '「居心地の良い作業場所」 誰かを待つ間の作業場所や待ち合わせ場所に使ってください。',
      dir : '/assets/world_creation/1.png',
      href : 'https://vrchat.com/home/world/wrld_9f0e09fd-8b1e-4e47-8365-8291ba494607',
    },
    {
      title : 'VRCくりえいてぃ部室',
      description : 'クリエイター向けのグループインスタンス。画面共有機能やアバター展示機能があります。',
      dir : '/assets/world_creation/2.png',
      href : 'https://vrchat.com/home/world/wrld_d7c43620-a581-4965-ab8a-323a03d3a968',
    },
    {
      title : 'よふかしと海-Midnight＆sea-',
      description : '初のフルスクラッチワールド',
      dir : '/assets/world_creation/3.png',
      href : 'https://vrchat.com/home/world/wrld_ffee5aac-3f94-4760-a5bb-7d8f5b608433',
    },
    {
      title : 'ConfessionSummer2024',
      description : 'とあるRPイベントの期間限定ワールドです。',
      dir : '/assets/world_creation/4.png',
      href : 'https://vrchat.com/home/world/wrld_77bc4b9c-0997-4936-b446-1a8a3f2e38f0',
    },
    {
      title : 'Club Mirage',
      description : '月一回不定期で行われるイベント、ClubMirageのワールドを製作しました。 見どころはキャストさんの全身を見れる円形のガラス張りのバーカウンターです。',
      dir : '/assets/world_creation/5.png',
      href : 'https://x.com/Mirage20249',
    },
    {
      title : "Nekoto's Chill home",
      description : 'Vtuber音琴ソラさんのホームワールドです',
      dir : '/assets/world_creation/6.png',
      href : 'https://vrchat.com/home/world/wrld_d7b7880e-3e16-4629-bdd1-7426420a0037',
    },
  ];

  const scrollMenu = (amount) => {
    const menu = document.getElementById("worldCreationImageList");
    menu.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section
      className={styles.worldCreation}
      id="world"
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>もるとんのワールド</div>
            {/* <button className={styles.contentHeaderButton}>もっと見る</button> */}
        </div>
        
        <div className={styles.contentBox}>
            <div className={styles.contentBoxImages} id="worldCreationImageList">
                {datas.map((oIndex, qIndex) =>
                  <div 
                    className={styles.contentBoxCard} 
                    onClick={() =>
                      window.open(`${datas[qIndex].href}`, "_blank")
                    }
                    style={{ cursor: "pointer" }}
                  >
                    <img src={datas[qIndex].dir} alt="item1" className={styles.contentBoxImage} />
                    <div className={styles.contentBoxCardText}>
                      <div className={styles.contentBoxCardTitle}>
                        {datas[qIndex].title}
                      </div>
                      <div className={styles.contentBoxCardContent}>
                        {datas[qIndex].description}
                      </div>
                    </div>
                  </div>
                )}
                <div
                  className={`${styles.contentBoxCard} ${styles.seeMoreCard}`}
                  onClick={() => window.open('https://moruton.booth.pm/', '_blank')}
                >
                  <div className={styles.seeMoreText}>もっと見る</div>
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
