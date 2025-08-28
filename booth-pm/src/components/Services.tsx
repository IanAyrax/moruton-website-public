  'use client';

  import React, { useEffect, useState } from 'react';
  import styles from './Services.module.css';
  import Image from 'next/image';
  import logoMorulabK from '../public/assets/MorulabK.png';
  import logoMorulabW from '../public/assets/MorulabW.png';

  const Services: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    return (
      <section
        className={styles.services}
      >
            <div className={styles.servicesTitle}>
                サービス
            </div>
            <div className={styles.servicesContent}>
              <div className={styles.servicesContentBoxes}>
                <div className={styles.serviceItem}>
                  <Image src={logoMorulabK} alt="Logo" className={styles.servicesContentLogo} style={{"visibility" : "hidden"}}/>
                  <div className={styles.servicesContentBox}>
                    <div className={styles.servicesContentBoxTitle}>
                      ワールド制作見積もり
                    </div>
                    <div className={styles.servicesContentBoxText}>
                      オリジナルのVRChatワールドを制作します。企画から実装まで、あなたの理想を形にします。
                    </div>
                  </div>
                </div>
                
                <div className={styles.serviceItem}>
                  <Image src={logoMorulabW} alt="Logo"  className={styles.servicesContentLogo}/>
                    <div className={styles.servicesContentBox}>
                      <div className={styles.servicesContentBoxTitle}>
                        ワールドギミック
                      </div>
                      <div className={styles.servicesContentBoxText}>
                        ワールド用の独自ギミックを開発販売。BOOTHにて各種ツールを提供しています。
                      </div>
                    </div>
                </div>
              </div>
              <div className={styles.servicesContentBoxes}>
                <div className={styles.serviceItem}>
                  <Image src={logoMorulabK} alt="Logo" className={styles.servicesContentLogo} />
                  <div className={styles.servicesContentBox}>
                    <div className={styles.servicesContentBoxTitle}>
                      アバターギミック
                    </div>
                    <div className={styles.servicesContentBoxText}>
                      アバター用の独自ギミックを開発販売。BOOTHにて各種ツールを提供しています。
                    </div>
                  </div>
                </div>

                <div className={styles.serviceItem}>
                  <Image src={logoMorulabK} alt="Logo" className={styles.servicesContentLogo} style={{"visibility" : "hidden"}}/>
                  <div className={styles.servicesContentBox}>
                    <div className={styles.servicesContentBoxTitle}>
                      Unityツール開発
                    </div>
                    <div className={styles.servicesContentBoxText}>
                      VRChat向けの便利なUnityエディタ拡張やUdonSharpスクリプトを開発しています。
                    </div>
                  </div>
                </div>
              </div>
            </div>
      </section>
    );
  };

  export default Services;
