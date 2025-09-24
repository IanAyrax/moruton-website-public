'use client';

import React, { useEffect, useState } from 'react';
import styles from './BoothShowcase.module.css';
import Link from 'next/link';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface BoothShowcaseProps {
  title: string;
  link: string;
  datas: any[];
  id?: string; // optional (like "avatar" or "world")
}

const BoothShowcase: React.FC<BoothShowcaseProps> = ({ title, link, datas, id = "boothList" }) => {
  const scrollMenu = (amount) => {
    const menu = document.getElementById(id + "Scroll");
    menu.scrollBy({ left: amount, behavior: "smooth" });
  };
  
  const [currentIndex, setCurrentIndex] = useState(0);
  //const [datas, setDatas] = useState<any[]>([]);

  return (
    <section
      className={styles.avatarGimmick}
      id={id}
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>{title}</div>
            {/* <Link href={link}>
              <button className={styles.contentHeaderButton}>もっと見る</button>
            </Link> */}
        </div>
        
        <div className={styles.contentBox}>
            <div className={styles.contentBoxImages} id={`${id}Scroll`}>
                {datas.map((item, index) => (
                  <img
                    key={item.productId}
                    src={item.imageURL}
                    alt={item.productName}
                    className={styles.contentBoxImage}

                    onClick={() =>
                      window.open(`${new URL(item.shopURL).origin}/items/${item.productId}`, "_blank")
                    }
                    style={{ cursor: "pointer" }}
                  />
                ))}
                <div
                  className={`${styles.contentBoxImage} ${styles.seeMoreCard}`}
                  onClick={() => window.open(link, '_blank')}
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

export default BoothShowcase;
