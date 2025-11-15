import React from "react";
import styles from "./projects.module.css";
import project from '../../assets/project.jpg'

export default () => (
  <div className={styles.projectsContainer}>
    <h2>Our Best Projects</h2>
    <div className={styles.project}>
      <div className={styles.projectImage}>
        {/* <img src={project} /> */}
      </div>
      <div style={{ textAlign: "left" }}>
        <h3>Lorem Ipsum Project</h3>
        <ProjectInfo />
        <p>
          Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
          alienum. Mea illum debet altera inermis ad vim. Eum in eros civibus
          platonem, mea doctus placerat ea, an mei idque quidam. Eu utinam
          dictas insolens est, per tempor mandamus adversarium ad.
        </p>
        <span className="readMore">Read More</span>
      </div>
      <div className={styles.controls}>
        <span>prev</span>
        <span>next</span>
      </div>
    </div>
  </div>
);

const ProjectInfo = () => (
  <div className={styles.projectInfo}>
    <LeftPanel />
    <RightPanel />
  </div>
);

const LeftPanel = () => (
  <div className={styles.infoPanel}>
    <div className={styles.topDivPanel}>
      <span className={styles.label}>Client:</span>
      <span>Private</span>
    </div>
    <div>
      <span className={styles.label}>Location:</span>
      <span>London</span>
    </div>
  </div>
);
const RightPanel = () => (
  <div className={styles.infoPanel}>
    <div className={styles.topDivPanel}>
      <span className={styles.label}>Date:</span>
      <span>2019</span>
    </div>
    <div>
      <span className={styles.label}>Typology?</span>
      <span>Extension</span>
    </div>
  </div>
);
