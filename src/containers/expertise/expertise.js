import React from "react";
import styles from "./expertise.module.css";
import residential from '../../assets/residential.jpg'
import retail from '../../assets/retail.jpg'
import commercial from '../../assets/commercial.jpg'

export default () => (
  <div className={styles.expertiseContainer}>
    <h2>What We Do</h2>
    <div className={styles.threeExpertise}>
      <div className={styles.expertise}>
        {/* <img src={residential} /> */}
        <div className={styles.residential}></div>
        <h3>Residential</h3>
        <p>
          Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
          alienum. Mea illum debet altera inermis vim. Eum in eros civibus
          platonem, mea doctus placerat.
        </p>
        <span className="readMore">Read More</span>
      </div>
      <div className={styles.expertise}>
        {/* <img src={retail} /> */}
        <div className={styles.retail}></div>
        <h3>Retail</h3>
        <p>
          Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
          alienum. Mea illum debet altera inermis vim. Eum in eros civibus
          platonem, mea doctus placerat.
        </p>
        <span className="readMore">Read More</span>
      </div>
      <div className={styles.expertise}>
        {/* <img src={commercial} /> */}
        <div className={styles.commercial}></div>
        <h3>Commercial</h3>
        <p>
          Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
          alienum. Mea illum debet altera inermis vim. Eum in eros civibus
          platonem, mea doctus placerat.
        </p>
        <span className="readMore">Read More</span>
      </div>
    </div>
  </div>
);
