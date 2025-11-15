import React from "react";
import styles from "./services.module.css";

export default () => (
  <div className={styles.servicesContainer}>
    <h2>What We Provide</h2>
    <Design />
    <Construction />
    <Management />
  </div>
);

const Design = () =>
  <div className={styles.service}>
    <div></div>
    <div style={{ textAlign: "right" }}>
      <h3>Design & Planning</h3>
      <p>
        Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
        alienum. Mea illum debet altera inermis ad vim. Eum in eros civibus
        platonem, mea doctus placerat ea, an mei idque quidam. Eu utinam
        dictas insolens est, per tempor mandamus adversarium ad.
        </p>
      <span className="readMore">Read More</span>
    </div>
    <div className={styles.designImageDiv} />
  </div>

const Construction = () =>
  <div className={styles.service}>
    <div className={styles.constructionImageDiv} />
    <div style={{ textAlign: "left" }}>
      <h3>Construction</h3>
      <p>
        Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
        alienum. Mea illum debet altera inermis ad vim. Eum in eros civibus
        platonem, mea doctus placerat ea, an mei idque quidam. Eu utinam
        dictas insolens est, per tempor mandamus adversarium ad.
        </p>
      <span className="readMore">Read More</span>
    </div>
    <div></div>
  </div>

const Management = () =>
  <div className={styles.service}>
    <div></div>
    <div style={{ textAlign: "right" }}>
      <h3>Project Management</h3>
      <p>
        Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
        alienum. Mea illum debet altera inermis ad vim. Eum in eros civibus
        platonem, mea doctus placerat ea, an mei idque quidam. Eu utinam
        dictas insolens est, per tempor mandamus adversarium ad.
        </p>
      <span className="readMore">Read More</span>
    </div>
    <div className={styles.managementImageDiv} />
  </div>