'use client';

import React, { useEffect, useState } from 'react';
import styles from './ContactUs.module.css';
import Image from 'next/image';
import logo from '../public/assets/MorulabK.png';


const ContactUs: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section
      className={styles.contactUs}
      id="contactus"
    >
      <div className={styles.contactUsBox}>
        <div className={styles.contactUsTitle}>
            お問い合わせ
        </div>
        <div className={styles.contactUsText}>
            制作のご依頼 ご相談はこちらから
        </div>
        <button className={styles.contactUsButton} 
          onClick={() =>
            window.open(`https://discord.com/invite/GHJwmyTcfXd`, "_blank")
          }
          style={{ cursor: "pointer" }}
        >
            お問い合わせはこちらへ！
        </button>
      </div>  
    </section>
  );
};

export default ContactUs;
