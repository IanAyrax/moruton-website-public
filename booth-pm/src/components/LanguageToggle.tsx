import { useState } from "react";
import Link from "next/link";
import styles from "./LanguageToggle.module.css";

// export default function LanguageToggle() {
//   const [activeLang, setActiveLang] = useState("JP");

//   return (
//     <div className={styles.language}>
//       <Link
//         href="#"
//         onClick={(e) => {
//           e.preventDefault();
//           setActiveLang("EN");
//         }}
//         className={activeLang === "EN" ? styles.active : styles.inactive}
//       >
//         EN
//       </Link>
//       <Link
//         href="#"
//         onClick={(e) => {
//           e.preventDefault();
//           setActiveLang("JP");
//         }}
//         className={activeLang === "JP" ? styles.active : styles.inactive}
//       >
//         JP
//       </Link>
//     </div>
//   );
// }

export default function LanguageToggle({ activeLang, setActiveLang }) {
  return (
    <div className={styles.language}>
      <button
        type="button"
        onClick={() => setActiveLang("EN")}
        className={activeLang === "EN" ? styles.active : styles.inactive}
        disabled
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setActiveLang("JP")}
        className={activeLang === "JP" ? styles.active : styles.inactive}
      >
        JP
      </button>
    </div>
  );
}