'use client';

import React, { useEffect, useState } from 'react';
import styles from './AvatarGimmick.module.css';
import Link from 'next/link';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


const scrollMenu = (amount) => {
  const menu = document.getElementById("avatarGimmickImageList");
  menu.scrollBy({ left: amount, behavior: "smooth" });
};

const AvatarGimmick: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [datas, setDatas] = useState<any[]>([]);

  useEffect(() => {
      async function fetchProducts() {
        const res = await fetch('/api/booth/items');
        const data = await res.json();

        //商品の表示件数
        const limitedData = data.items.slice(0, 15);
        setDatas(limitedData);

        console.log(limitedData);
      }
      fetchProducts();
  }, []);

  return (
    <section
      className={styles.avatarGimmick}
      id="avatar"
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>もるらぼのアバターギミック</div>
            {/* <Link href="https://moruton.booth.pm/">
              <button className={styles.contentHeaderButton}>もっと見る</button>
            </Link> */}
        </div>
        
        <div className={styles.contentBox}>
            <div className={styles.contentBoxImages} id="avatarGimmickImageList">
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

export default AvatarGimmick;
