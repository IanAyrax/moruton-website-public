'use client';

import React, { useEffect, useState } from 'react';
import styles from './Note.module.css';
import Link from 'next/link';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


const scrollMenu = (amount) => {
  const menu = document.getElementById("noteArticlesList");
  menu.scrollBy({ left: amount, behavior: "smooth" });
};

const Note: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [datas, setDatas] = useState<any[]>([]);

  useEffect(() => {
      async function fetchProducts() {
        const res = await fetch("/api/note/article");
        const data = await res.json();

        //商品の表示件数
        // const limitedData = data.items.slice(0, 15);
        setDatas(data.data.contents);

        console.log(data.data.contents);
      }
      fetchProducts();
  }, []);

  return (
    <section
      className={styles.avatarGimmick}
      id="avatar"
    >
        <div className={styles.contentHeader}>
            <div className={styles.contentHeaderTitle}>もるらぼの記事</div>
            {/* <Link href="https://note.com/mortonlaboratory">
              <button className={styles.contentHeaderButton}>もっと見る</button>
            </Link> */}
        </div>
        
        <div className={styles.contentBox}>
            {<div className={styles.contentBoxImages} id="noteArticlesList">
                {datas.map((item, index) => (
                  // <img
                  //   key={item.productId}
                  //   src={item.imageURL}
                  //   alt={item.productName}
                  //   className={styles.contentBoxImage}

                  //   onClick={() =>
                  //     window.open(`${new URL(item.shopURL).origin}/items/${item.productId}`, "_blank")
                  //   }
                  //   style={{ cursor: "pointer" }}
                  // />
                  <div 
                    className={styles.articleCard}
                    onClick={() =>
                      window.open(`${new URL(item.noteUrl)}`, "_blank")
                    }
                  >
                    <div className={styles.articleHeader}>
                      <div className={styles.articleTitle}>{item.name}</div>
                      <img className={styles.articleImage} src={item.eyecatch}/>
                    </div>
                    <div className={styles.articleBody}>{item.body}</div>    
                  </div>
                ))}

                <div
                  className={`${styles.articleCard} ${styles.seeMoreCard}`}
                  onClick={() => window.open('https://moruton.booth.pm/', '_blank')}
                >
                  <div className={styles.seeMoreText}>もっと見る</div>
                </div>
            </div>}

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

export default Note;
