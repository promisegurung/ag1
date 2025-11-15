import React from "react";
import styles from "./about.module.css";

export default () => (
    <>
        <div className={styles.aboutContainer}>
            <h2>Who We Are</h2>
        </div>
        <div className={styles.absoluteDiv}>
            <div className={styles.about}>
                <div></div>
                <div style={{ textAlign: "right" }}>
                    <h3>A little bit about us</h3>
                    <p>
                        Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
                        alienum. Mea illum debet altera inermis ad vim. Eum in eros civibus
                        platonem, mea doctus placerat ea, an mei idque quidam. Eu utinam
                        dictas insolens est, per tempor mandamus adversarium ad.
        </p>
                    <span className="readMore">Read More</span>
                </div>
                <div className={styles.teamImageDiv} />
            </div>
        </div>
    </>
);

// export default () => (
//     <div className={styles.aboutContainer}>
//         <h2>Who We Are</h2>
//         <div className={styles.absoluteDiv}>
//             <div className={styles.about}>
//                 <div></div>
//                 <div style={{ textAlign: "right" }}>
//                     <h3>A little bit about us</h3>
//                     <p>
//                         Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
//                         alienum. Mea illum debet altera inermis ad vim. Eum in eros civibus
//                         platonem, mea doctus placerat ea, an mei idque quidam. Eu utinam
//                         dictas insolens est, per tempor mandamus adversarium ad.
//         </p>
//                     <span className="readMore">Read More</span>
//                 </div>
//                 <div>
//                     <img />
//                 </div>
//             </div>
//         </div>
//     </div>
// );