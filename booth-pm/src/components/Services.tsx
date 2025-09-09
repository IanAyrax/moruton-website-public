  'use client';

  import React, { useEffect, useState } from 'react';
  import styles from './Services.module.css';
  import Image from 'next/image';
  import logoMorulabK from '../public/assets/MorulabK.png';
  import logoMorulabW from '../public/assets/MorulabW.png';
  import Modal from "components/Modal";

  interface Question {
    question: string;
    optionsTitle: string[];
    optionsContent: string[];
    optionsPrice: number[];
  }


  const Services: React.FC = () => {
    const questions: Question[] = [
      {
        question : "ワールドの規模",
        optionsTitle : ["小規模ワールド", "中規模ワールド", "大規模ワールド"],
        optionsContent : ["個人向けや少人数向けのシンプルな空間", "イベントや中規模集会向け", "広い集会やパブリック利用向け"],
        optionsPrice : [10000, 30000, 50000],
      },
      {
        question : "モデリングの有無",
        optionsTitle : ["なし", "小物や内装のモデリングあり", "外観も含め完全ワンオフ"],
        optionsContent : ["既存アセットで対応する場合", "内装・細部のオリジナルモデリング", "外観も含めた完全オーダーメイドのモデリング"],
        optionsPrice : [0, 20000, 40000],
      },
      {
        question : "U＃ ワールドギミック",
        optionsTitle : ["VRC提供の基本機能のみ", "標準的なギミック", "カスタムシステム"],
        optionsContent : ["シンプルなインタラクション", "スイッチやワープポータル等、一般的なギミックを利用", "独自仕様の高度なシステム（詳細は応相談）"],
        optionsPrice : [0, 10000, 20000],
      },
      {
        question : "ワールドの基本設定",
        optionsTitle : ["オプション機能なし", "ユーザー設定システム", "フルオプション"],
        optionsContent : ["デフォルトの設定で十分", "動画プレイヤーやスカイボックスなど定番の機能の設定・導入", "ワールド独自の機能や完全なワンオフ機能"],
        optionsPrice : [0, 10000, 30000],
      },
      {
        question : "納期について",
        optionsTitle : ["標準（2～3か月）", "急ぎ（1～2か月）", "超特急（1か月以内）"],
        optionsContent : ["一般的なスケジュール", "短納期での制作希望", "非常に短い納期を希望"],
        optionsPrice : [0, 50000, 100000],
      },
      {
        question : "継続的な保守点検について",
        optionsTitle : ["はい", "いいえ"],
        optionsContent : ["中規模：月額20,000円、大規模：月額30,000円での保守点検サービスを利用", "保守点検サービスは不要"],
        optionsPrice : [0, 0],
      },
      {
        question : "作りたいワールドは明確に決まっていますか？",
        optionsTitle : ["はい", "いいえ"],
        optionsContent : ["ワールドのデザインに関しての提案は行わない", "大雑把な雰囲気のヒアリング後、デザイン提案を行います。また、作業開始前に2～3回ほど希望のすり合わせを実施します"],
        optionsPrice : [0, 20000],
      },
    ];

    const [currentQuestionsIndex, setCurrentQuestionsIndex] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
    const [showReceipt, setShowReceipt] = useState(false);  

    const handleSelect = (qIndex: number, oIndex: number) => {
      const updated = [...answers];
      updated[qIndex] = oIndex;
      setAnswers(updated);

      // go to next question if not last
      if (qIndex < questions.length - 1) {
          setCurrentQuestionsIndex(qIndex + 1);
        } else {
          setShowReceipt(true); // show receipt after last question
        }
    };

    const handleBack = (qIndex: number) => {
      setCurrentQuestionsIndex(qIndex - 1);
    };

    const handleRetry = () => {
      setShowReceipt(false);
      setAnswers(Array(questions.length).fill(null));
      setCurrentQuestionsIndex(0);
    };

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
                    <button 
                      className={styles.servicesContentBoxButton}
                      onClick={() => isModalOpen ? setIsModalOpen(false) : setIsModalOpen(true)}
                    >
                      見積もりを作成
                    </button>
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

            {/* Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
              {/* <h2>見積もりフォーム</h2>
              <p>ここに7つの質問を入れて価格を計算できます。</p> */}
              <div className={styles.quizForm}>
                {!showReceipt ? (
                  <div className={styles.questionCard}>
                    <div className={styles.estimatePaymentTitle}>ワールド制作見積もり</div>
                    <div className={styles.progressBarWrapper}>
                      <div
                        className={styles.progressBarFill}
                        style={{
                          width: `${((currentQuestionsIndex + 1) / questions.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <div className={styles.questionTitle}>{questions[currentQuestionsIndex].question}</div>
                    <div className={styles.options}>
                      {questions[currentQuestionsIndex].optionsTitle.map((title, oIndex) => (
                        <button
                          key={oIndex}
                          className={`${styles.option} ${
                            answers[currentQuestionsIndex] === oIndex ? styles.selected : ""
                          }`}
                          onClick={() => handleSelect(currentQuestionsIndex, oIndex)}
                        >
                          <div>
                            <strong>{title}</strong>
                            <p className={styles.optionText}>{questions[currentQuestionsIndex].optionsContent[oIndex]}</p>
                          </div>
                          <div>
                            <span>+ ¥{questions[currentQuestionsIndex].optionsPrice[oIndex].toLocaleString()}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    { currentQuestionsIndex != 0 ? (
                        <div className={styles.questionFooter}>
                          <button 
                            className={styles.servicesContentBoxButton}　style={{"padding" : "5px"}}
                            onClick={() => handleBack(currentQuestionsIndex)} 
                          >戻る</button>
                        </div>
                    ) : <div></div>}
                  </div>
                ) : (
                  <div className={styles.receipt}>
                    <div className={styles.receiptTitle}>見積もり結果</div>
                    <div className={styles.receiptTitle} style={{"font-size" : "1.5rem"}}>概算お見積もり金額</div>
                    <div className={styles.receiptTitle}>
                      ¥{answers.reduce(
                        (sum, oIndex, qIndex) =>
                          oIndex !== null ? sum + questions[qIndex].optionsPrice[oIndex] : sum,
                        0
                      ).toLocaleString()}
                    </div>
                    <div className={styles.receiptTitle} style={{"font-size" : "1rem"}}>+ 小規模ワールドの保守点検は行っていません</div>
                    <br/>
                    <div className={styles.receiptReminder}>
                      お見積もり金額に含まれるもの：
                      <br/>• 基本制作費
                      <br/>• 選択されたオプション機能
                      <br/>※この金額は概算です。詳細は個別相談となります。
                    </div>
                    <br/>
                    <div style={{"display" : "flex", "flex-direction" : "column","gap" : "0.5rem"}}>
                      <div style={{"font-weight": "bold", "font-size" : "1.5rem"}}>
                        選択内容  
                      </div>
                      <ul style={{"display" : "flex", "flex-direction" : "column","gap" : "0.5rem"}}>
                        {answers.map((oIndex, qIndex) =>
                          oIndex !== null ? (
                          <div>
                            <li key={qIndex} style={{"display" : "flex", "justify-content" : "space-between"}}>
                              <div style={{"display" : "flex", "flex-direction" : "column"}}>
                                <strong>{questions[qIndex].question}:</strong>{" "}
                                {questions[qIndex].optionsTitle[oIndex]}
                              </div>
                              <div>
                                - ¥ {questions[qIndex].optionsPrice[oIndex].toLocaleString()}
                              </div>
                            </li>
                            <div className={styles.verticalLine}></div>
                          </div>
                          ) : null
                        )}
                      </ul>
                    </div>
                    <br/>
                    <div className={styles.receiptFooter}>
                      <button className={styles.servicesContentBoxButton}
                        onClick={() => handleRetry()}
                      >もう一度見積もりを作成</button>
                      <button className={styles.servicesContentBoxButton}
                        onClick={() =>
                          window.open(`https://discord.com/invite/GHJwmyTcfXd`, "_blank")
                        }
                      >お問い合わせはこちら（discord）</button>
                    </div>
                  </div>
                )}
              </div>
            </Modal>
      </section>
    );
  };

  export default Services;
